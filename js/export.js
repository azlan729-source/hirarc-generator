/*
 * Export builders (CSV, JSON, file names, date formatting) and a browser download helper.
 * Builders are pure so they can be tested in Node.
 * Browser global: HirarcExport. Node: module.exports.
 */
var HirarcExport = (function () {
  "use strict";

  var nodeReq = (typeof require === "function") ? require : null;
  var I18n = (typeof HirarcI18n !== "undefined") ? HirarcI18n : nodeReq("./i18n.js");
  var Risk = (typeof HirarcRisk !== "undefined") ? HirarcRisk : nodeReq("./risk.js");
  var Storage = (typeof HirarcStorage !== "undefined") ? HirarcStorage : nodeReq("./storage.js");
  var Req = (typeof HIRARC_REQUIREMENTS !== "undefined") ? HIRARC_REQUIREMENTS : nodeReq("./data/requirements.js");

  var BOM = "\uFEFF";
  var CRLF = "\r\n";

  // "YYYY-MM-DD" -> "DD/MM/YYYY" (string split, no Date parsing so no timezone shift); "" if invalid.
  function formatDate(iso) {
    var v = Storage.cleanDate(iso);
    if (!v) return "";
    var p = v.split("-");
    return p[2] + "/" + p[1] + "/" + p[0];
  }

  // Local calendar date of a Date as YYYY-MM-DD (not UTC).
  function localDateStamp(d) {
    var date = d || new Date();
    function two(n) { return (n < 10 ? "0" : "") + n; }
    return date.getFullYear() + "-" + two(date.getMonth() + 1) + "-" + two(date.getDate());
  }

  // One CSV cell: always quoted, quotes doubled, formula-like starts neutralised with a leading '.
  function csvCell(value) {
    var s = (value === null || value === undefined) ? "" : String(value);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function csvLine(cells) { return cells.map(csvCell).join(","); }

  // Additional controls as "Elimination: ..." lines, skipping empty ones.
  function combineRecommended(rec, lang) {
    var r = rec || {};
    return Storage.HIERARCHY.filter(function (k) { return r[k] && String(r[k]).trim() !== ""; })
      .map(function (k) { return I18n.t("col." + k, null, lang) + ": " + r[k]; })
      .join("\n");
  }

  function levelLabel(lv, lang) { return lv ? I18n.t("level." + lv, null, lang) : ""; }

  // Client / agency name for the header ("None" when not set).
  function clientName(id, lang) {
    var c = Req.clientById(id);
    return c ? I18n.pick(c.name, lang) : I18n.t("req.clientNone", null, lang);
  }

  // Header block lines: [label, value] in display order.
  function headerLines(h, lang) {
    function t(k) { return I18n.t(k, null, lang); }
    var appr = t("header.approvedBy") + " – ";
    return [
      [t("header.title"), h.title],
      [t("header.refNo"), h.refNo],
      [t("header.company"), h.company],
      [t("header.department"), h.department],
      [t("header.location"), h.location],
      [t("header.assessmentDate"), formatDate(h.assessmentDate)],
      [t("header.reviewDate"), formatDate(h.reviewDate)],
      [t("header.preparedBy"), h.preparedBy],
      [appr + t("header.name"), h.approvedName],
      [appr + t("header.position"), h.approvedPosition],
      [appr + t("header.approvedDate"), formatDate(h.approvedDate)],
      [t("req.client"), clientName(h.client, lang)],
      [t("req.foreignWorkers"), h.foreignWorkers === true ? t("req.yes") : t("req.no")]
    ];
  }

  function columnHeaders(lang) {
    function t(k) { return I18n.t(k, null, lang); }
    return [
      t("col.no"), t("col.activity"), t("col.hazard"),
      t("col.physical"), t("col.chemical"), t("col.biological"), t("col.ergonomic"), t("col.psychosocial"),
      t("col.effect"), t("col.existingControls"), t("col.likelihoodJustification"),
      t("col.likelihood"), t("col.severity"), t("csv.score"), t("csv.level"),
      t("col.recommended"),
      t("col.residualLikelihood"), t("col.residualSeverity"), t("csv.residualScore"), t("csv.residualLevel"),
      t("col.pic"), t("col.dueDate"), t("col.remarks")
    ];
  }

  function rowCells(row, index, lang) {
    var yes = I18n.t("csv.yes", null, lang);
    var cls = row.classification || {};
    var risk = Risk.assess(row.likelihood, row.severity);
    var res = Risk.assess(row.residualLikelihood, row.residualSeverity);
    function num(v) { return (v === null || v === undefined) ? "" : String(v); }
    return [
      String(index + 1), row.activity, row.hazard
    ].concat(Storage.CLASSES.map(function (k) { return cls[k] ? yes : ""; })).concat([
      row.effect, row.existingControls, row.likelihoodJustification,
      num(row.likelihood), num(row.severity), num(risk.score), levelLabel(risk.level, lang),
      combineRecommended(row.recommended, lang),
      num(row.residualLikelihood), num(row.residualSeverity), num(res.score), levelLabel(res.level, lang),
      row.pic, formatDate(row.dueDate), row.remarks
    ]);
  }

  // Full CSV text (UTF-8 BOM, CRLF line endings, every cell quoted).
  function buildCsv(assessment, lang) {
    var a = assessment;
    var lines = headerLines(a.header || {}, lang).map(csvLine);
    lines.push("");
    lines.push(csvLine(columnHeaders(lang)));
    (a.rows || []).forEach(function (row, i) { lines.push(csvLine(rowCells(row, i, lang))); });
    return BOM + lines.join(CRLF) + CRLF;
  }

  // Pretty JSON of the normalised assessment (schemaVersion 1).
  function buildJson(assessment) {
    var res = Storage.normalize(assessment);
    return JSON.stringify(res.ok ? res.assessment : assessment, null, 2) + "\n";
  }

  // File-name-safe slug: ASCII letters/digits and single dashes only.
  function slug(text) {
    var s = String(text || "");
    if (s.normalize) s = s.normalize("NFKD");
    s = s.replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    if (s.length > 60) s = s.slice(0, 60).replace(/-+$/, "");
    return s;
  }

  function fileName(assessment, ext, date) {
    var h = (assessment && assessment.header) || {};
    var base = slug(h.refNo) || slug(h.title) || "assessment";
    return "hirarc-" + base + "-" + localDateStamp(date) + "." + ext;
  }

  // Browser only: download text via Blob + object URL + temporary <a download>.
  function download(text, name, mime) {
    var blob = new Blob([text], { type: mime }); // text may be a string or a Uint8Array
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  return {
    BOM: BOM,
    formatDate: formatDate,
    clientName: clientName,
    localDateStamp: localDateStamp,
    csvCell: csvCell,
    combineRecommended: combineRecommended,
    headerLines: headerLines,
    columnHeaders: columnHeaders,
    rowCells: rowCells,
    buildCsv: buildCsv,
    buildJson: buildJson,
    slug: slug,
    fileName: fileName,
    download: download
  };
}());

if (typeof module !== "undefined" && module.exports) { module.exports = HirarcExport; }
