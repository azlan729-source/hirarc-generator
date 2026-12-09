/*
 * Formatted Excel (.xlsx) export, written without any library.
 * buildXlsx(assessment, lang) returns a Uint8Array: a ZIP (stored, no compression) holding
 * the minimum SpreadsheetML parts. One sheet laid out like the HIRARC form: title, header block,
 * a bordered table with a frozen header row, risk-level colours and a risk-level legend.
 * Set up to print on A4 landscape, fit to one page wide, header row repeated on every page.
 * Sheet 2 "Site Entry Requirements": everyone-on-site items, the client's passport / entry card and
 * task certificates for the worksheet's hazards (HIRARC_REQUIREMENTS.checklist), A4 landscape.
 * Browser global: HirarcXlsx. Node: module.exports.
 */
var HirarcXlsx = (function () {
  "use strict";

  var nodeReq = (typeof require === "function") ? require : null;
  var I18n = (typeof HirarcI18n !== "undefined") ? HirarcI18n : nodeReq("./i18n.js");
  var Risk = (typeof HirarcRisk !== "undefined") ? HirarcRisk : nodeReq("./risk.js");
  var Exp = (typeof HirarcExport !== "undefined") ? HirarcExport : nodeReq("./export.js");
  var Matrix = (typeof HIRARC_MATRIX !== "undefined") ? HIRARC_MATRIX : nodeReq("./data/matrix.js");
  var Req = (typeof HIRARC_REQUIREMENTS !== "undefined") ? HIRARC_REQUIREMENTS : nodeReq("./data/requirements.js");

  var MIME = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  var SHEET = "HIRARC";
  var NCOL = 23;
  var MAX_CELL = 32767;  // Excel's limit per cell
  var LINE_PT = 13;      // one line of Arial 10, in points

  // Column widths (Excel character units), one per CSV column.
  var WIDTHS = [5, 24, 24, 4.5, 4.5, 4.5, 4.5, 4.5, 26, 30, 24, 6, 6, 7, 11, 38, 6, 6, 7, 11, 16, 11, 20];
  var ROTATED = [3, 4, 5, 6, 7, 11, 12, 13, 16, 17, 18];   // narrow columns: header text turned 90°
  var NUMERIC = [0, 11, 12, 13, 16, 17, 18];
  var CENTERED = [0, 3, 4, 5, 6, 7, 11, 12, 13, 16, 17, 18, 21];
  var LEVEL_COLS = [14, 19];

  // Style ids (cellXfs order in STYLES below).
  var S = { title: 1, sub: 2, label: 3, value: 4, th: 5, thRot: 6, td: 7, tdC: 8, low: 9, medium: 10, high: 11 };

  var STYLES = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<fonts count="5">' +
      '<font><sz val="10"/><name val="Arial"/></font>' +
      '<font><b/><sz val="14"/><color rgb="FF1F3A5F"/><name val="Arial"/></font>' +
      '<font><i/><sz val="9"/><color rgb="FF595959"/><name val="Arial"/></font>' +
      '<font><b/><sz val="10"/><name val="Arial"/></font>' +
      '<font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Arial"/></font>' +
    '</fonts>' +
    '<fills count="7">' +
      '<fill><patternFill patternType="none"/></fill>' +
      '<fill><patternFill patternType="gray125"/></fill>' +
      fill("FFE8EDF2") + fill("FF1F3A5F") + fill("FF2E7D32") + fill("FFF0B400") + fill("FFC62828") +
    '</fills>' +
    '<borders count="2">' +
      '<border><left/><right/><top/><bottom/><diagonal/></border>' +
      '<border>' + side("left") + side("right") + side("top") + side("bottom") + '<diagonal/></border>' +
    '</borders>' +
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
    '<cellXfs count="12">' +
      '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
      xf(1, 0, 0, '<alignment vertical="center"/>') +
      xf(2, 0, 0, '<alignment vertical="center"/>') +
      xf(3, 2, 1, '<alignment vertical="center" wrapText="1"/>') +
      xf(0, 0, 1, '<alignment vertical="center" wrapText="1"/>') +
      xf(4, 3, 1, '<alignment horizontal="center" vertical="center" wrapText="1"/>') +
      xf(4, 3, 1, '<alignment horizontal="center" vertical="center" textRotation="90" wrapText="1"/>') +
      xf(0, 0, 1, '<alignment vertical="top" wrapText="1"/>') +
      xf(0, 0, 1, '<alignment horizontal="center" vertical="top" wrapText="1"/>') +
      xf(4, 4, 1, '<alignment horizontal="center" vertical="center" wrapText="1"/>') +
      xf(3, 5, 1, '<alignment horizontal="center" vertical="center" wrapText="1"/>') +
      xf(4, 6, 1, '<alignment horizontal="center" vertical="center" wrapText="1"/>') +
    '</cellXfs>' +
    '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
    '</styleSheet>';

  function fill(rgb) {
    return '<fill><patternFill patternType="solid"><fgColor rgb="' + rgb + '"/><bgColor indexed="64"/></patternFill></fill>';
  }
  function side(name) { return '<' + name + ' style="thin"><color rgb="FF808080"/></' + name + '>'; }
  function xf(font, fillId, border, align) {
    return '<xf numFmtId="0" fontId="' + font + '" fillId="' + fillId + '" borderId="' + border + '" xfId="0"' +
      ' applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">' + align + '</xf>';
  }

  // ------------------------------------------------------------------ XML helpers
  function esc(value) {
    var s = (value === null || value === undefined) ? "" : String(value);
    // Drop characters XML 1.0 does not allow, normalise line breaks.
    s = s.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g, "");
    if (s.length > MAX_CELL) s = s.slice(0, MAX_CELL);
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // 0 -> A, 25 -> Z, 26 -> AA
  function colName(i) {
    var s = "", n = i + 1;
    while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
    return s;
  }
  function ref(c, r) { return colName(c) + r; }

  // Estimated wrapped line count of text in a cell the given width (character units) wide.
  function lineCount(text, width) {
    var perLine = Math.max(1, Math.floor(width * 1.1));
    return String(text || "").split("\n").reduce(function (sum, part) {
      return sum + Math.max(1, Math.ceil(part.length / perLine));
    }, 0);
  }
  function span(c1, c2) {
    var w = 0;
    for (var c = c1; c <= c2; c++) w += WIDTHS[c];
    return w;
  }

  // ------------------------------------------------------------------ sheet builder
  function Sheet() {
    this.rows = [];      // { r, ht, cells: [xml] }
    this.merges = [];
  }
  Sheet.prototype.row = function (r, ht) {
    var row = { r: r, ht: ht, cells: [] };
    this.rows.push(row);
    return row;
  };
  function strCell(c, r, style, text) {
    var s = esc(text);
    if (s === "") return '<c r="' + ref(c, r) + '" s="' + style + '"/>';
    return '<c r="' + ref(c, r) + '" s="' + style + '" t="inlineStr"><is><t xml:space="preserve">' + s + '</t></is></c>';
  }
  function numCell(c, r, style, n) {
    return '<c r="' + ref(c, r) + '" s="' + style + '"><v>' + n + '</v></c>';
  }
  // Text in c1..c2 merged; every cell gets the style so the border is drawn all round.
  Sheet.prototype.merged = function (row, c1, c2, style, text) {
    row.cells.push(strCell(c1, row.r, style, text));
    for (var c = c1 + 1; c <= c2; c++) row.cells.push('<c r="' + ref(c, row.r) + '" s="' + style + '"/>');
    if (c2 > c1) this.merges.push(ref(c1, row.r) + ":" + ref(c2, row.r));
  };

  function levelStyle(level) { return level ? S[level] : S.tdC; }

  function buildSheetXml(assessment, lang) {
    function t(k, vars) { return I18n.t(k, vars, lang); }
    var a = assessment || {};
    var h = a.header || {};
    var sh = new Sheet();
    var last = NCOL - 1;

    // Title + basis
    sh.merged(sh.row(1, 24), 0, last, S.title, t("xlsx.formTitle"));
    sh.merged(sh.row(2, 15), 0, last, S.sub, t("print.basis"));

    // Header block: 6 lines on the left (A:B label, C:K value), the rest on the right (L:O, P:W).
    var lines = Exp.headerLines(h, lang);
    var leftN = Math.ceil(lines.length / 2);
    var r = 4;
    for (var i = 0; i < leftN; i++, r++) {
      var L = lines[i], R = lines[i + leftN];
      var n = Math.max(lineCount(L[1], span(2, 10)), lineCount(L[0], span(0, 1)),
        R ? Math.max(lineCount(R[1], span(15, 22)), lineCount(R[0], span(11, 14))) : 1);
      var row = sh.row(r, Math.max(18, n * LINE_PT + 5));
      sh.merged(row, 0, 1, S.label, L[0]);
      sh.merged(row, 2, 10, S.value, L[1]);
      if (R) {
        sh.merged(row, 11, 14, S.label, R[0]);
        sh.merged(row, 15, 22, S.value, R[1]);
      }
    }

    // Table header
    var headRow = r + 1;
    var heads = Exp.columnHeaders(lang);
    var headPt = 30;
    heads.forEach(function (text, c) {
      if (ROTATED.indexOf(c) !== -1) {
        var px = WIDTHS[c] * 7 + 5;                                  // column width in pixels
        var fit = Math.max(1, Math.floor(px * 0.75 / LINE_PT));     // lines that fit across it
        headPt = Math.max(headPt, Math.ceil(text.length / fit) * 7.5 + 16);
      } else {
        headPt = Math.max(headPt, lineCount(text, WIDTHS[c] * 0.9) * LINE_PT + 8);
      }
    });
    var hr = sh.row(headRow, Math.min(headPt, 160));
    heads.forEach(function (text, c) {
      hr.cells.push(strCell(c, headRow, ROTATED.indexOf(c) !== -1 ? S.thRot : S.th, text));
    });

    // Table body
    var rowNo = headRow;
    (a.rows || []).forEach(function (row, idx) {
      rowNo++;
      var cells = Exp.rowCells(row, idx, lang);
      var levels = {
        14: Risk.assess(row.likelihood, row.severity).level,
        19: Risk.assess(row.residualLikelihood, row.residualSeverity).level
      };
      var n = 1;
      cells.forEach(function (v, c) { n = Math.max(n, lineCount(v, WIDTHS[c])); });
      var out = sh.row(rowNo, n * LINE_PT + 5);
      cells.forEach(function (v, c) {
        if (LEVEL_COLS.indexOf(c) !== -1) { out.cells.push(strCell(c, rowNo, levelStyle(levels[c]), v)); return; }
        var style = CENTERED.indexOf(c) !== -1 ? S.tdC : S.td;
        if (NUMERIC.indexOf(c) !== -1 && /^\d+$/.test(v)) out.cells.push(numCell(c, rowNo, style, v));
        else out.cells.push(strCell(c, rowNo, style, v));
      });
    });

    // Legend: risk level, score range and action (DOSH Table D)
    var lr = rowNo + 2;
    (Matrix.levels || []).forEach(function (lv, k) {
      var lab = lv.label[lang] || lv.label.en;
      var act = lv.action[lang] || lv.action.en;
      var row = sh.row(lr + k, Math.max(18, lineCount(act, span(3, 15)) * LINE_PT + 5));
      // A:B of all legend rows become one merged label cell (merge added below).
      row.cells.push(strCell(0, row.r, S.label, k === 0 ? t("xlsx.legend") : ""));
      row.cells.push(strCell(1, row.r, S.label, ""));
      row.cells.push(strCell(2, row.r, S[lv.key], lv.min + "–" + lv.max + "  " + lab));
      sh.merged(row, 3, 15, S.value, act);
    });
    var lastRow = lr + (Matrix.levels || []).length - 1;
    if (lastRow >= lr) sh.merges.push(ref(0, lr) + ":" + ref(1, lastRow));

    // Assemble
    sh.rows.sort(function (x, y) { return x.r - y.r; });
    var rowsXml = sh.rows.map(function (row) {
      return '<row r="' + row.r + '" ht="' + row.ht + '" customHeight="1">' + row.cells.join("") + '</row>';
    }).join("");
    var cols = WIDTHS.map(function (w, c) {
      return '<col min="' + (c + 1) + '" max="' + (c + 1) + '" width="' + w + '" customWidth="1"/>';
    }).join("");
    var footerLeft = esc(String(h.refNo || h.title || "").replace(/&/g, "&&"));
    var footerRight = esc(t("xlsx.page", { p: "&P", n: "&N" }));
    var merges = sh.merges.length
      ? '<mergeCells count="' + sh.merges.length + '">' + sh.merges.map(function (m) { return '<mergeCell ref="' + m + '"/>'; }).join("") + '</mergeCells>'
      : "";

    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"' +
      ' xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>' +
      '<dimension ref="A1:' + ref(last, lastRow) + '"/>' +
      '<sheetViews><sheetView workbookViewId="0" zoomScale="90" zoomScaleNormal="90">' +
      '<pane ySplit="' + headRow + '" topLeftCell="A' + (headRow + 1) + '" activePane="bottomLeft" state="frozen"/>' +
      '<selection pane="bottomLeft" activeCell="A' + (headRow + 1) + '" sqref="A' + (headRow + 1) + '"/>' +
      '</sheetView></sheetViews>' +
      '<sheetFormatPr defaultRowHeight="13"/>' +
      '<cols>' + cols + '</cols>' +
      '<sheetData>' + rowsXml + '</sheetData>' +
      merges +
      '<printOptions horizontalCentered="1"/>' +
      '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.6" header="0.3" footer="0.3"/>' +
      '<pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/>' +
      '<headerFooter><oddFooter>&amp;L' + footerLeft + '&amp;R' + footerRight + '</oddFooter></headerFooter>' +
      '</worksheet>';
  }

  // ------------------------------------------------------------------ sheet 2: site entry requirements
  // Columns: No. | Card / certificate | Who | Issued by | Valid for | Status | Basis and what to check | Rows
  var E_WIDTHS = [5, 44, 22, 22, 20, 18, 50, 8];
  var E_CENTERED = [0, 5, 7];

  function eSpan(c1, c2) {
    var w = 0;
    for (var c = c1; c <= c2; c++) w += E_WIDTHS[c];
    return w;
  }

  function buildEntryXml(assessment, lang) {
    function t(k, vars) { return I18n.t(k, vars, lang); }
    function pick(o) { return o ? I18n.pick(o, lang) : ""; }
    var a = assessment || {};
    var h = a.header || {};
    var list = Req.checklist(a);
    var sh = new Sheet();
    var last = E_WIDTHS.length - 1;
    var r = 1;

    function note(style, text, minPt) {
      var row = sh.row(r, Math.max(minPt || 18, lineCount(text, eSpan(0, last)) * LINE_PT + 5));
      sh.merged(row, 0, last, style, text);
      r++;
    }

    sh.merged(sh.row(r, 24), 0, last, S.title, t("req.heading")); r++;
    var refLine = "HIRARC – " + (String(h.title || "").trim() || t("common.untitled")) + (String(h.refNo || "").trim() ? " / " + String(h.refNo).trim() : "");
    sh.merged(sh.row(r, 15), 0, last, S.sub, refLine); r++;
    r++;
    note(S.label, t("req.note", { date: Exp.formatDate(list.checked) }));
    note(S.value, t("req.statusNote"));
    var site = sh.row(r, 18);
    sh.merged(site, 0, 1, S.label, t("req.client"));
    sh.merged(site, 2, 4, S.value, Exp.clientName(h.client, lang));
    sh.merged(site, 5, 5, S.label, t("req.foreignWorkers"));
    sh.merged(site, 6, last, S.value, h.foreignWorkers === true ? t("req.yes") : t("req.no"));
    r++;

    function cells(it, rows, no) {
      var name = [it.task ? pick(it.task) + ":" : "", pick(it.name), pick(it.condition)].filter(Boolean).join("\n");
      var issued = [pick(it.issuedBy) || "–", it.duration ? t("req.course") + " " + pick(it.duration) : ""].filter(Boolean).join("\n");
      var valid = it.validFor ? pick(it.validFor) : (it.check ? t("req.notConfirmed") : "–");
      var basis = [pick(it.basis), it.check ? t("req.check") + " " + pick(it.check) : "",
        it.plantCf ? t("req.cf") + " " + pick(it.plantCf) : ""].filter(Boolean).join("\n");
      return [String(no), name, pick(it.who) || "–", issued, valid, pick(it.status.label), basis, rows ? rows.join(", ") : ""];
    }

    function table(heading, notes, items, withRows) {
      r++;
      sh.merged(sh.row(r, 20), 0, last, S.label, heading); r++;
      notes.forEach(function (n) { note(S.value, n); });
      if (!items.length) return;
      var heads = [t("col.no"), t("req.colItem"), t("req.colWho"), t("req.colIssuedBy"), t("req.colValid"),
        t("req.colStatus"), t("req.colBasis"), withRows ? t("req.colRows") : ""];
      // Without a Rows column, Basis spans G:H.
      var hr = sh.row(r, 30);
      heads.forEach(function (text, c) {
        if (!withRows && c === 6) sh.merged(hr, 6, 7, S.th, text);
        else if (withRows || c < 6) hr.cells.push(strCell(c, r, S.th, text));
      });
      r++;
      items.forEach(function (x, i) {
        var v = withRows ? cells(x.item, x.rows, i + 1) : cells(x, null, i + 1);
        var n = 1;
        v.forEach(function (text, c) {
          var w = (!withRows && c === 6) ? eSpan(6, 7) : E_WIDTHS[c];
          n = Math.max(n, lineCount(text, w));
        });
        var row = sh.row(r, n * LINE_PT + 5);
        v.forEach(function (text, c) {
          var style = E_CENTERED.indexOf(c) !== -1 ? S.tdC : S.td;
          if (c === 0) row.cells.push(numCell(c, r, style, i + 1));
          else if (!withRows && c === 6) sh.merged(row, 6, 7, style, text);
          else if (withRows || c < 6) row.cells.push(strCell(c, r, style, text));
        });
        r++;
      });
    }

    table(t("req.everyoneHeading"), [t("req.everyoneSub")], list.everyone, false);

    var clientNotes = [];
    if (!list.client) clientNotes.push(t("req.clientNoneText"));
    else if (list.client.note) clientNotes.push(pick(list.client.note));
    table(t("req.clientHeading", { client: Exp.clientName(h.client, lang) }), clientNotes, list.clientItems, false);

    var taskNotes = [t("req.linkNote")];
    if (list.unlinkedRows.length) {
      taskNotes.push(t(list.unlinkedRows.length === 1 ? "req.unlinkedOne" : "req.unlinked", { rows: list.unlinkedRows.join(", ") }));
    }
    if (!list.tasks.length) taskNotes.push(t("req.tasksNone"));
    table(t("req.tasksHeading"), taskNotes, list.tasks, true);

    var lastRow = r - 1;
    sh.rows.sort(function (x, y) { return x.r - y.r; });
    var rowsXml = sh.rows.map(function (row) {
      return '<row r="' + row.r + '" ht="' + row.ht + '" customHeight="1">' + row.cells.join("") + '</row>';
    }).join("");
    var cols = E_WIDTHS.map(function (w, c) {
      return '<col min="' + (c + 1) + '" max="' + (c + 1) + '" width="' + w + '" customWidth="1"/>';
    }).join("");
    var footerLeft = esc(String(h.refNo || h.title || "").replace(/&/g, "&&"));
    var footerRight = esc(t("xlsx.page", { p: "&P", n: "&N" }));
    var merges = sh.merges.length
      ? '<mergeCells count="' + sh.merges.length + '">' + sh.merges.map(function (m) { return '<mergeCell ref="' + m + '"/>'; }).join("") + '</mergeCells>'
      : "";

    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"' +
      ' xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>' +
      '<dimension ref="A1:' + ref(last, lastRow) + '"/>' +
      '<sheetViews><sheetView workbookViewId="0" zoomScale="90" zoomScaleNormal="90"/></sheetViews>' +
      '<sheetFormatPr defaultRowHeight="13"/>' +
      '<cols>' + cols + '</cols>' +
      '<sheetData>' + rowsXml + '</sheetData>' +
      merges +
      '<printOptions horizontalCentered="1"/>' +
      '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.6" header="0.3" footer="0.3"/>' +
      '<pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/>' +
      '<headerFooter><oddFooter>&amp;L' + footerLeft + '&amp;R' + footerRight + '</oddFooter></headerFooter>' +
      '</worksheet>';
  }

  function headRowOf(assessment, lang) {
    var n = Exp.headerLines((assessment && assessment.header) || {}, lang).length;
    return 4 + Math.ceil(n / 2) + 1;
  }

  function parts(assessment, lang) {
    var headRow = headRowOf(assessment, lang);
    var R = "http://schemas.openxmlformats.org/package/2006/relationships";
    var OD = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    var WS = "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml";
    var entryName = esc(I18n.t("req.sheetName", null, lang));
    return [
      ["[Content_Types].xml", X +
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
        '<Default Extension="xml" ContentType="application/xml"/>' +
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
        '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="' + WS + '"/>' +
        '<Override PartName="/xl/worksheets/sheet2.xml" ContentType="' + WS + '"/>' +
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
        '</Types>'],
      ["_rels/.rels", X + '<Relationships xmlns="' + R + '">' +
        '<Relationship Id="rId1" Type="' + OD + '/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ["xl/workbook.xml", X +
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="' + OD + '">' +
        '<sheets><sheet name="' + SHEET + '" sheetId="1" r:id="rId1"/><sheet name="' + entryName + '" sheetId="2" r:id="rId2"/></sheets>' +
        '<definedNames><definedName name="_xlnm.Print_Titles" localSheetId="0">' + SHEET + '!$' + headRow + ':$' + headRow + '</definedName></definedNames>' +
        '</workbook>'],
      ["xl/_rels/workbook.xml.rels", X + '<Relationships xmlns="' + R + '">' +
        '<Relationship Id="rId1" Type="' + OD + '/worksheet" Target="worksheets/sheet1.xml"/>' +
        '<Relationship Id="rId2" Type="' + OD + '/worksheet" Target="worksheets/sheet2.xml"/>' +
        '<Relationship Id="rId3" Type="' + OD + '/styles" Target="styles.xml"/></Relationships>'],
      ["xl/styles.xml", STYLES],
      ["xl/worksheets/sheet1.xml", buildSheetXml(assessment, lang)],
      ["xl/worksheets/sheet2.xml", buildEntryXml(assessment, lang)]
    ];
  }

  // ------------------------------------------------------------------ ZIP (stored)
  var CRC_TABLE = (function () {
    var tbl = [];
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      tbl[n] = c >>> 0;
    }
    return tbl;
  }());
  function crc32(bytes) {
    var c = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function utf8(s) { return new TextEncoder().encode(s); }

  function zip(files) {
    var chunks = [], central = [], offset = 0;
    function u16(v) { return [v & 0xFF, (v >>> 8) & 0xFF]; }
    function u32(v) { return [v & 0xFF, (v >>> 8) & 0xFF, (v >>> 16) & 0xFF, (v >>> 24) & 0xFF]; }
    var DOS_DATE = 0x0021; // 1980-01-01, fixed so output is deterministic
    files.forEach(function (f) {
      var name = utf8(f[0]), data = utf8(f[1]), crc = crc32(data);
      var common = [].concat(u16(20), u16(0), u16(0), u16(0), u16(DOS_DATE), u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0));
      var local = [].concat(u32(0x04034b50), common);
      chunks.push(Uint8Array.from(local), name, data);
      central.push(Uint8Array.from([].concat(u32(0x02014b50), u16(20), common, u16(0), u16(0), u16(0), u32(0), u32(offset))), name);
      offset += local.length + name.length + data.length;
    });
    var cdSize = central.reduce(function (s, c) { return s + c.length; }, 0);
    var end = Uint8Array.from([].concat(u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length), u32(cdSize), u32(offset), u16(0)));
    var all = chunks.concat(central, [end]);
    var out = new Uint8Array(all.reduce(function (s, c) { return s + c.length; }, 0));
    var p = 0;
    all.forEach(function (c) { out.set(c, p); p += c.length; });
    return out;
  }

  function buildXlsx(assessment, lang) { return zip(parts(assessment, lang)); }

  return { MIME: MIME, buildXlsx: buildXlsx, buildSheetXml: buildSheetXml, buildEntryXml: buildEntryXml, parts: parts, crc32: crc32, colName: colName, esc: esc };
}());

if (typeof module !== "undefined" && module.exports) { module.exports = HirarcXlsx; }
