/*
 * UI strings (English + Bahasa Melayu) and helpers to apply them to the DOM.
 * BM worksheet labels follow the DOSH/JKKP HIRARC reference form.
 * Risk level words come from HIRARC_MATRIX.levels so badges, legend and matrix always agree.
 * Browser global: HirarcI18n. Node: module.exports.
 */
var HirarcI18n = (function () {
  "use strict";

  var LANGS = ["en", "ms"];
  var STORAGE_KEY = "hirarc.lang";

  var EN = {
    "app.language": "Language",
    "app.skip": "Skip to worksheet",
    "app.subtitle": "Hazard identification, risk assessment and risk control (DOSH 2008)",
    "app.title": "HIRARC Generator",

    "col.actions": "Row actions",
    "col.activity": "Work activity",
    "col.administrative": "Administrative",
    "col.biological": "Biological",
    "col.chemical": "Chemical",
    "col.classification": "Hazard classification",
    "col.dueDate": "Due date",
    "col.effect": "Event and consequence",
    "col.elimination": "Elimination",
    "col.engineering": "Engineering",
    "col.ergonomic": "Ergonomic",
    "col.existingControls": "Existing risk controls (if any)",
    "col.hazard": "Hazard",
    "col.likelihood": "Likelihood (L)",
    "col.likelihoodJustification": "Likelihood justification",
    "col.likelihoodJustificationPh": "e.g. Task done daily; 1 near miss in the last 12 months; existing controls partly effective",
    "col.no": "No.",
    "col.physical": "Physical",
    "col.pic": "Person in charge",
    "col.picDue": "Person in charge (due date)",
    "col.ppe": "PPE",
    "col.psychosocial": "Psychosocial",
    "col.recommended": "Additional risk controls",
    "col.remarks": "Remarks",
    "col.residualLikelihood": "Residual likelihood (L)",
    "col.residualRisk": "Residual risk",
    "col.residualSeverity": "Residual severity (S)",
    "col.risk": "Risk",
    "col.severity": "Severity (S)",
    "col.substitution": "Substitution",

    "common.cancel": "Cancel",
    "common.close": "Close",
    "common.confirmDelete": "Delete",
    "common.untitled": "Untitled assessment",
    "confirm.title": "Are you sure?",
    "confirm.deleteRow": "Delete row {n}? This cannot be undone.",
    "confirm.deleteAssessment": "Delete the assessment “{title}”? This cannot be undone.",
    "confirm.unsavedLeave": "This assessment has changes that are not saved. Choose Cancel and use Export JSON first to keep a copy, or continue and lose the unsaved changes.",
    "confirm.continueAnyway": "Continue anyway",

    "footer.disclaimer": "This is a helper tool. The assessment must be reviewed and approved by a competent person. It is not legal advice.",
    "footer.privacy": "Assessments are saved only in this browser. Export JSON to keep a backup or move to another device.",

    "group.assessment": "Risk assessment",
    "group.control": "Risk control",
    "group.identification": "Hazard identification",
    "group.reassessment": "Risk re-assessment",
    "group.remarks": "Remarks",

    "header.approvedBy": "Approved by",
    "header.approvedDate": "Date",
    "header.assessmentDate": "Assessment date",
    "header.company": "Company & project title",
    "header.companyPh": "e.g. ABC Engineering Sdn Bhd / Warehouse extension project",
    "header.department": "Department / section",
    "header.departmentPh": "e.g. Maintenance",
    "header.heading": "Assessment details",
    "header.location": "Location",
    "header.locationPh": "e.g. Plant 2, Pasir Gudang",
    "header.name": "Name",
    "header.position": "Position",
    "header.preparedBy": "Prepared by",
    "header.preparedByPh": "Name and position",
    "header.refNo": "Reference no.",
    "header.refNoPh": "e.g. HIRARC-MNT-001",
    "header.reviewDate": "Review date",
    "header.signature": "Signature",
    "header.signatureHint": "Sign on the printed copy",
    "header.title": "Activity / work title",
    "header.titlePh": "Activity / work title, e.g. Roof sheet replacement",

    "hint.administrative": "Change the way people work",
    "hint.elimination": "Remove the hazard completely",
    "hint.engineering": "Isolate people from the hazard",
    "hint.ppe": "Protect the worker with personal protective equipment",
    "hint.substitution": "Replace with something less hazardous",

    "legend.highRange": "15–25",
    "legend.lowRange": "1–4",
    "legend.mediumRange": "5–12",
    "legend.note": "L = likelihood (1–5), S = severity (1–5), Risk = L × S. Re-assessment = expected risk after the additional controls are in place. ✓ = hazard classification.",

    "level.high": "High",
    "level.low": "Low",
    "level.medium": "Medium",

    "library.add": "Add",
    "library.all": "All",
    "library.categoryLabel": "Filter by category",
    "library.count": "{n} hazards.",
    "library.countOne": "1 hazard.",
    "library.empty": "No hazards match your search. Try a shorter word or choose another category.",
    "library.hint": "Pick a hazard to add it as a new row. You still need to rate L and S for your site. Legal references are copied into Remarks: check that they apply to your site.",
    "library.searchLabel": "Search hazards",
    "library.searchPh": "Search hazards, activities, effects",
    "library.title": "Hazard library",

    "matrix.axisCols": "Columns: severity",
    "matrix.axisRows": "Rows: likelihood",
    "matrix.corner": "L \\ S",
    "matrix.gridHeading": "Risk matrix",
    "matrix.heading": "Risk matrix reference (DOSH 5 × 5)",
    "matrix.hierarchyHeading": "Hierarchy of controls",
    "matrix.intro": "Risk = Likelihood (L) × Severity (S). Rate each hazard with the existing controls in place.",
    "matrix.levelsHeading": "Risk level and action",
    "matrix.likelihoodHeading": "Likelihood (L)",
    "matrix.severityHeading": "Severity (S)",

    "print.basis": "Based on DOSH Guidelines for HIRARC 2008",

    "risk.badge": "Risk {score}: {level}",
    "risk.notRated": "Not rated",

    "row.delete": "Delete row",
    "row.down": "Move row down",
    "row.duplicate": "Duplicate row",
    "row.label": "Row",
    "row.up": "Move row up",

    "saved.current": "Open now",
    "saved.delete": "Delete assessment",
    "saved.empty": "No saved assessments yet. Your current work is saved automatically as you type.",
    "saved.hint": "Saved in this browser only. Open one to continue editing.",
    "saved.new": "Start a new assessment",
    "saved.rows": "{n} rows",
    "saved.rowsOne": "1 row",
    "saved.title": "Saved assessments",
    "saved.updated": "Updated",

    "sheet.addFromLibrary": "Add from hazard library",
    "sheet.addRow": "Add row",
    "sheet.emptyText": "Add a blank row, or pick a common hazard from the library and adjust it to your site.",
    "sheet.emptyTitle": "No hazards listed yet",
    "sheet.heading": "Assessment worksheet",
    "sheet.rows": "rows",

    "status.error": "Not saved",
    "status.saved": "Saved",
    "status.saving": "Saving…",

    "toast.deleted": "Assessment deleted.",
    "toast.exported": "{file} downloaded.",
    "toast.exportError": "Export failed. Please try again.",
    "toast.importInvalid": "Import failed: this is not a valid HIRARC JSON file.",
    "toast.importOk": "Assessment imported.",
    "toast.importRead": "Import failed: the file could not be read.",
    "toast.importTooLarge": "Import failed: the file is too large.",
    "toast.importTooManyRows": "This file has more than 500 rows and cannot be imported.",
    "toast.importVersion": "Import failed: this file uses an unsupported format version.",
    "toast.newAssessment": "New assessment started.",
    "toast.opened": "Assessment opened.",
    "toast.rowLimit": "Row limit reached ({n} rows).",
    "toast.storageError": "Could not save in this browser (storage is full or disabled). Export JSON to keep your work.",
    "toast.storageCorrupt": "The saved assessments in this browser could not be read. A backup copy of the stored data was kept and nothing was overwritten. Export JSON to keep your work.",
    "toast.storageCorruptNoBackup": "The saved assessments in this browser could not be read and no backup copy could be made, so nothing was saved. Export JSON to keep your work.",
    "toast.changedElsewhere": "This assessment was changed in another tab. The latest saved version is now shown.",
    "toast.changedElsewhereKept": "This assessment was changed in another tab. Your edits here are not saved: keep editing to save them over the other version, or export JSON.",
    "toast.deletedElsewhere": "This assessment was deleted in another tab.",
    "toast.deletedElsewhereKept": "This assessment was deleted in another tab. Your edits here are not saved: keep editing to save them again, or export JSON.",

    "toolbar.exportCsv": "Export CSV",
    "toolbar.exportJson": "Export JSON",
    "toolbar.importJson": "Import JSON",
    "toolbar.label": "Assessment actions",
    "toolbar.new": "New",
    "toolbar.print": "Print / PDF",
    "toolbar.saved": "Saved assessments",

    "csv.level": "Risk level",
    "csv.residualLevel": "Residual risk level",
    "csv.residualScore": "Residual risk (L × S)",
    "csv.score": "Risk (L × S)",
    "csv.yes": "Y"
  };

  var MS = {
    "app.language": "Bahasa",
    "app.skip": "Langkau ke lembaran kerja",
    "app.subtitle": "Pengenalpastian hazard, penaksiran risiko dan kawalan risiko (JKKP 2008)",
    "app.title": "Penjana HIRARC",

    "col.actions": "Tindakan baris",
    "col.activity": "Aktiviti Kerja",
    "col.administrative": "Pentadbiran",
    "col.biological": "Biologikal",
    "col.chemical": "Kimia",
    "col.classification": "Pengelasan Hazard",
    "col.dueDate": "Tarikh akhir",
    "col.effect": "Peristiwa dan Akibat",
    "col.elimination": "Penghapusan",
    "col.engineering": "Kejuruteraan",
    "col.ergonomic": "Ergonomik",
    "col.existingControls": "Kawalan Risiko Sedia Ada (Jika Ada)",
    "col.hazard": "Hazard",
    "col.likelihood": "Kemungkinan (L)",
    "col.likelihoodJustification": "Justifikasi Kemungkinan",
    "col.likelihoodJustificationPh": "cth: Kerja dibuat setiap hari; 1 near miss dalam 12 bulan lepas; kawalan sedia ada sebahagian berkesan",
    "col.no": "No.",
    "col.physical": "Fizikal",
    "col.pic": "Orang yang ditugaskan",
    "col.picDue": "Orang yang ditugaskan (Tarikh akhir)",
    "col.ppe": "PPE",
    "col.psychosocial": "Psikososial",
    "col.recommended": "Kawalan Risiko Tambahan",
    "col.remarks": "Catatan",
    "col.residualLikelihood": "Kemungkinan semula (L)",
    "col.residualRisk": "RMN semula",
    "col.residualSeverity": "Keterukan semula (S)",
    "col.risk": "RMN",
    "col.severity": "Keterukan (S)",
    "col.substitution": "Penggantian",

    "common.cancel": "Batal",
    "common.close": "Tutup",
    "common.confirmDelete": "Padam",
    "common.untitled": "Penaksiran tanpa tajuk",
    "confirm.title": "Adakah anda pasti?",
    "confirm.deleteRow": "Padam baris {n}? Tindakan ini tidak boleh dibuat asal.",
    "confirm.deleteAssessment": "Padam penaksiran “{title}”? Tindakan ini tidak boleh dibuat asal.",
    "confirm.unsavedLeave": "Penaksiran ini mempunyai perubahan yang belum disimpan. Pilih Batal dan gunakan Eksport JSON dahulu untuk menyimpan salinan, atau teruskan dan perubahan tersebut akan hilang.",
    "confirm.continueAnyway": "Teruskan juga",

    "footer.disclaimer": "Ini ialah alat bantuan. Penaksiran mesti disemak dan diluluskan oleh orang yang kompeten. Ia bukan nasihat undang-undang.",
    "footer.privacy": "Penaksiran disimpan dalam pelayar ini sahaja. Eksport JSON untuk menyimpan salinan sandaran atau memindahkannya ke peranti lain.",

    "group.assessment": "PENILAIAN RISIKO",
    "group.control": "KAWALAN RISIKO",
    "group.identification": "PENGENALPASTIAN HAZARD",
    "group.reassessment": "PENILAIAN SEMULA RISIKO",
    "group.remarks": "CATATAN",

    "header.approvedBy": "Diluluskan Oleh",
    "header.approvedDate": "Tarikh",
    "header.assessmentDate": "Tarikh Pentaksiran",
    "header.company": "Syarikat & Tajuk Projek",
    "header.companyPh": "cth. ABC Engineering Sdn Bhd / Projek tambahan gudang",
    "header.department": "Jabatan/Bahagian",
    "header.departmentPh": "cth. Penyelenggaraan",
    "header.heading": "Maklumat penaksiran",
    "header.location": "Lokasi",
    "header.locationPh": "cth. Loji 2, Pasir Gudang",
    "header.name": "Nama",
    "header.position": "Jawatan",
    "header.preparedBy": "Disediakan Oleh",
    "header.preparedByPh": "Nama dan jawatan",
    "header.refNo": "No Rujukan",
    "header.refNoPh": "cth. HIRARC-MNT-001",
    "header.reviewDate": "Tarikh Semakan",
    "header.signature": "Tandatangan",
    "header.signatureHint": "Tandatangan pada salinan bercetak",
    "header.title": "Tajuk aktiviti / kerja",
    "header.titlePh": "Tajuk aktiviti / kerja, cth. Penggantian kepingan bumbung",

    "hint.administrative": "Ubah cara orang bekerja",
    "hint.elimination": "Hapuskan hazard sepenuhnya",
    "hint.engineering": "Asingkan orang daripada hazard",
    "hint.ppe": "Lindungi pekerja dengan kelengkapan pelindung diri",
    "hint.substitution": "Gantikan dengan sesuatu yang kurang berbahaya",

    "legend.highRange": "15–25",
    "legend.lowRange": "1–4",
    "legend.mediumRange": "5–12",
    "legend.note": "L = kemungkinan (1–5), S = keterukan (1–5), RMN = L × S. Penilaian semula = risiko yang dijangka selepas kawalan tambahan dilaksanakan. ✓ = pengelasan hazard.",

    "level.high": "Tinggi",
    "level.low": "Rendah",
    "level.medium": "Sederhana",

    "library.add": "Tambah",
    "library.all": "Semua",
    "library.categoryLabel": "Tapis mengikut kategori",
    "library.count": "{n} hazard.",
    "library.countOne": "1 hazard.",
    "library.empty": "Tiada hazard sepadan dengan carian anda. Cuba perkataan yang lebih pendek atau pilih kategori lain.",
    "library.hint": "Pilih hazard untuk menambahnya sebagai baris baharu. Anda masih perlu menilai L dan S untuk tapak anda. Rujukan perundangan disalin ke dalam Catatan: semak sama ada ia terpakai untuk tapak anda.",
    "library.searchLabel": "Cari hazard",
    "library.searchPh": "Cari hazard, aktiviti, akibat",
    "library.title": "Pustaka hazard",

    "matrix.axisCols": "Lajur: keterukan",
    "matrix.axisRows": "Baris: kemungkinan",
    "matrix.corner": "L \\ S",
    "matrix.gridHeading": "Matriks risiko",
    "matrix.heading": "Rujukan matriks risiko (JKKP 5 × 5)",
    "matrix.hierarchyHeading": "Hierarki kawalan",
    "matrix.intro": "RMN = Kemungkinan (L) × Keterukan (S). Nilaikan setiap hazard dengan kawalan sedia ada.",
    "matrix.levelsHeading": "Tahap risiko dan tindakan",
    "matrix.likelihoodHeading": "Kemungkinan (L)",
    "matrix.severityHeading": "Keterukan (S)",

    "print.basis": "Berdasarkan Garis Panduan HIRARC JKKP 2008",

    "risk.badge": "RMN {score}: {level}",
    "risk.notRated": "Belum dinilai",

    "row.delete": "Padam baris",
    "row.down": "Alih baris ke bawah",
    "row.duplicate": "Salin baris",
    "row.label": "Baris",
    "row.up": "Alih baris ke atas",

    "saved.current": "Sedang dibuka",
    "saved.delete": "Padam penaksiran",
    "saved.empty": "Belum ada penaksiran disimpan. Kerja semasa anda disimpan secara automatik semasa anda menaip.",
    "saved.hint": "Disimpan dalam pelayar ini sahaja. Buka satu untuk terus menyunting.",
    "saved.new": "Mulakan penaksiran baharu",
    "saved.rows": "{n} baris",
    "saved.rowsOne": "1 baris",
    "saved.title": "Penaksiran tersimpan",
    "saved.updated": "Dikemas kini",

    "sheet.addFromLibrary": "Tambah daripada pustaka hazard",
    "sheet.addRow": "Tambah baris",
    "sheet.emptyText": "Tambah baris kosong, atau pilih hazard biasa daripada pustaka dan sesuaikan dengan tapak anda.",
    "sheet.emptyTitle": "Belum ada hazard disenaraikan",
    "sheet.heading": "Lembaran kerja penaksiran risiko",
    "sheet.rows": "baris",

    "status.error": "Tidak disimpan",
    "status.saved": "Disimpan",
    "status.saving": "Menyimpan…",

    "toast.deleted": "Penaksiran dipadam.",
    "toast.exported": "{file} dimuat turun.",
    "toast.exportError": "Eksport gagal. Sila cuba lagi.",
    "toast.importInvalid": "Import gagal: fail ini bukan fail JSON HIRARC yang sah.",
    "toast.importOk": "Penaksiran diimport.",
    "toast.importRead": "Import gagal: fail tidak dapat dibaca.",
    "toast.importTooLarge": "Import gagal: fail terlalu besar.",
    "toast.importTooManyRows": "Fail ini mempunyai lebih daripada 500 baris dan tidak boleh diimport.",
    "toast.importVersion": "Import gagal: versi format fail tidak disokong.",
    "toast.newAssessment": "Penaksiran baharu dimulakan.",
    "toast.opened": "Penaksiran dibuka.",
    "toast.rowLimit": "Had baris dicapai ({n} baris).",
    "toast.storageError": "Tidak dapat menyimpan dalam pelayar ini (storan penuh atau dinyahdayakan). Eksport JSON untuk menyimpan kerja anda.",
    "toast.storageCorrupt": "Penaksiran tersimpan dalam pelayar ini tidak dapat dibaca. Salinan sandaran data storan telah disimpan dan tiada apa-apa yang ditulis ganti. Eksport JSON untuk menyimpan kerja anda.",
    "toast.storageCorruptNoBackup": "Penaksiran tersimpan dalam pelayar ini tidak dapat dibaca dan salinan sandaran tidak dapat dibuat, jadi tiada apa-apa disimpan. Eksport JSON untuk menyimpan kerja anda.",
    "toast.changedElsewhere": "Penaksiran ini telah diubah dalam tab lain. Versi terkini yang disimpan kini dipaparkan.",
    "toast.changedElsewhereKept": "Penaksiran ini telah diubah dalam tab lain. Suntingan anda di sini belum disimpan: teruskan menyunting untuk menyimpannya menggantikan versi lain, atau eksport JSON.",
    "toast.deletedElsewhere": "Penaksiran ini telah dipadam dalam tab lain.",
    "toast.deletedElsewhereKept": "Penaksiran ini telah dipadam dalam tab lain. Suntingan anda di sini belum disimpan: teruskan menyunting untuk menyimpannya semula, atau eksport JSON.",

    "toolbar.exportCsv": "Eksport CSV",
    "toolbar.exportJson": "Eksport JSON",
    "toolbar.importJson": "Import JSON",
    "toolbar.label": "Tindakan penaksiran",
    "toolbar.new": "Baharu",
    "toolbar.print": "Cetak / PDF",
    "toolbar.saved": "Penaksiran tersimpan",

    "csv.level": "Tahap risiko",
    "csv.residualLevel": "Tahap risiko semula",
    "csv.residualScore": "RMN semula (L × S)",
    "csv.score": "RMN (L × S)",
    "csv.yes": "Y"
  };

  // Level words come from the matrix data when it is available.
  var matrix = (typeof HIRARC_MATRIX !== "undefined") ? HIRARC_MATRIX
    : (typeof require === "function" ? require("./data/matrix.js") : null);
  if (matrix && matrix.levels) {
    matrix.levels.forEach(function (lv) {
      if (lv.label && lv.label.en) EN["level." + lv.key] = lv.label.en;
      if (lv.label && lv.label.ms) MS["level." + lv.key] = lv.label.ms;
    });
  }

  var dict = { en: EN, ms: MS };
  var current = "en";

  function isLang(l) { return LANGS.indexOf(l) !== -1; }

  // Translate a key; {name} placeholders are replaced from vars. Falls back to EN, then the key.
  function t(key, vars, lang) {
    var l = isLang(lang) ? lang : current;
    var s = Object.prototype.hasOwnProperty.call(dict[l], key) ? dict[l][key]
      : (Object.prototype.hasOwnProperty.call(EN, key) ? EN[key] : key);
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (m, name) {
        return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : m;
      });
    }
    return s;
  }

  // Pick a { en, ms } text from data objects in the current (or given) language.
  function pick(obj, lang) {
    if (!obj || typeof obj !== "object") return "";
    var l = isLang(lang) ? lang : current;
    return typeof obj[l] === "string" ? obj[l] : (typeof obj.en === "string" ? obj.en : "");
  }

  // Default language: saved choice, else "ms" for Malay browsers, else "en".
  function detect(stored, navLang) {
    if (isLang(stored)) return stored;
    return (typeof navLang === "string" && navLang.toLowerCase().indexOf("ms") === 0) ? "ms" : "en";
  }

  function getLang() { return current; }
  function setLang(l) { if (isLang(l)) current = l; return current; }

  var ATTRS = [
    ["data-i18n-placeholder", "placeholder"],
    ["data-i18n-title", "title"],
    ["data-i18n-aria", "aria-label"]
  ];

  // Apply translations to root and all its descendants (works on detached clones too).
  function apply(root) {
    if (!root || !root.querySelectorAll) return;
    function each(sel, fn) {
      if (root.matches && root.matches(sel)) fn(root);
      var list = root.querySelectorAll(sel);
      for (var i = 0; i < list.length; i++) fn(list[i]);
    }
    each("[data-i18n]", function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    ATTRS.forEach(function (pair) {
      each("[" + pair[0] + "]", function (el) { el.setAttribute(pair[1], t(el.getAttribute(pair[0]))); });
    });
  }

  // Browser helpers for the remembered language (storage may be disabled: never throw).
  function loadStoredLang() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storeLang(l) {
    try { window.localStorage.setItem(STORAGE_KEY, l); return true; } catch (e) { return false; }
  }

  return {
    LANGS: LANGS,
    STORAGE_KEY: STORAGE_KEY,
    dict: dict,
    t: t,
    pick: pick,
    detect: detect,
    getLang: getLang,
    setLang: setLang,
    apply: apply,
    loadStoredLang: loadStoredLang,
    storeLang: storeLang
  };
}());

if (typeof module !== "undefined" && module.exports) { module.exports = HirarcI18n; }
