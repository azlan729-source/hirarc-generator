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
    "confirm.deleteRow": "Delete row {n}? You can't undo this.",
    "confirm.deleteAssessment": "Delete “{title}”? You can't undo this.",
    "confirm.unsavedLeave": "You have unsaved changes. Cancel and Export JSON first if you want a copy, or carry on and lose them.",
    "confirm.continueAnyway": "Continue anyway",

    "footer.disclaimer": "Helper tool only. A competent person must review and approve the assessment. Not legal advice.",
    "footer.privacy": "Saved in this browser only. Export JSON to back up or move to another device.",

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

    "hint.administrative": "Change how the work is done",
    "hint.elimination": "Get rid of the hazard",
    "hint.engineering": "Isolate people from the hazard",
    "hint.ppe": "Protect the worker with PPE",
    "hint.substitution": "Swap for something less hazardous",

    "legend.highRange": "15–25",
    "legend.lowRange": "1–4",
    "legend.mediumRange": "5–12",
    "legend.note": "L = likelihood (1–5), S = severity (1–5), Risk = L × S. Re-assessment = risk once the extra controls are in place. ✓ = hazard class.",

    "level.high": "High",
    "level.low": "Low",
    "level.medium": "Medium",

    "library.add": "Add",
    "library.all": "All",
    "library.categoryLabel": "Filter by category",
    "library.count": "{n} hazards.",
    "library.countOne": "1 hazard.",
    "library.empty": "Nothing found. Try a shorter word or another category.",
    "library.hint": "Pick a hazard to add it as a row. You still rate L and S yourself. Legal refs go into Remarks, so check they fit your site.",
    "library.searchLabel": "Search hazards",
    "library.searchPh": "Search hazards, activities, effects",
    "library.title": "Hazard library",

    "matrix.axisCols": "Columns: severity",
    "matrix.axisRows": "Rows: likelihood",
    "matrix.corner": "L \\ S",
    "matrix.gridHeading": "Risk matrix",
    "matrix.heading": "Risk matrix reference (DOSH 5 × 5)",
    "matrix.hierarchyHeading": "Hierarchy of controls",
    "matrix.intro": "Risk = Likelihood (L) × Severity (S). Rate each hazard with the controls already in place.",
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
    "saved.empty": "Nothing saved yet. Your work saves as you type.",
    "saved.hint": "Stored in this browser only. Open one to keep working.",
    "saved.new": "Start a new assessment",
    "saved.rows": "{n} rows",
    "saved.rowsOne": "1 row",
    "saved.title": "Saved assessments",
    "saved.updated": "Updated",

    "sheet.addFromLibrary": "Add from hazard library",
    "sheet.addRow": "Add row",
    "sheet.emptyText": "Add a blank row, or pick a hazard from the library and adjust it for your site.",
    "sheet.emptyTitle": "No hazards yet",
    "sheet.heading": "Assessment worksheet",
    "sheet.rows": "rows",

    "status.error": "Not saved",
    "status.saved": "Saved",
    "status.saving": "Saving…",

    "toast.deleted": "Assessment deleted.",
    "toast.exported": "{file} downloaded.",
    "toast.exportError": "Export failed. Try again.",
    "toast.importInvalid": "Can't import: not a HIRARC JSON file.",
    "toast.importOk": "Assessment imported.",
    "toast.importRead": "Can't import: couldn't read the file.",
    "toast.importTooLarge": "Can't import: file too big.",
    "toast.importTooManyRows": "Can't import: more than 500 rows.",
    "toast.importVersion": "Can't import: unsupported file version.",
    "toast.newAssessment": "New assessment started.",
    "toast.opened": "Assessment opened.",
    "toast.rowLimit": "Row limit reached ({n} rows).",
    "toast.storageError": "Couldn't save. Browser storage is full or turned off. Export JSON so you don't lose your work.",
    "toast.storageCorrupt": "Couldn't read the assessments saved in this browser. The data was backed up and nothing was overwritten. Export JSON to keep your work.",
    "toast.storageCorruptNoBackup": "Couldn't read the assessments saved in this browser or back them up, so nothing was saved. Export JSON to keep your work.",
    "toast.changedElsewhere": "Changed in another tab. Showing the latest version.",
    "toast.changedElsewhereKept": "Changed in another tab. Your edits here aren't saved yet. Keep editing to save over the other version, or export JSON.",
    "toast.deletedElsewhere": "Deleted in another tab.",
    "toast.deletedElsewhereKept": "Deleted in another tab. Your edits here aren't saved yet. Keep editing to save them again, or export JSON.",

    "toolbar.exportCsv": "Export CSV",
    "toolbar.exportJson": "Export JSON",
    "toolbar.exportXlsx": "Export Excel",
    "toast.inAppExport": "Downloads are usually blocked inside this app. If you can't find {file}, tap ⋯ or ⋮ at the top, choose “Open in browser” and export again.",
    "inapp.title": "Open this page in your browser",
    "inapp.body": "You opened this link inside an app such as LinkedIn, Facebook or Instagram. Its built-in browser blocks downloads and Print / PDF. Tap ⋯ or ⋮ at the top and choose “Open in browser”.",
    "xlsx.formTitle": "Hazard Identification, Risk Assessment and Risk Control (HIRARC)",
    "xlsx.legend": "Risk level (L × S)",
    "xlsx.page": "Page {p} of {n}",
    "toolbar.importJson": "Import JSON",
    "toolbar.label": "Assessment actions",
    "toolbar.new": "New",
    "toolbar.print": "Print / PDF",
    "toolbar.saved": "Saved assessments",

    "csv.level": "Risk level",
    "csv.residualLevel": "Residual risk level",
    "csv.residualScore": "Residual risk (L × S)",
    "csv.score": "Risk (L × S)",
    "csv.yes": "Y",

    "req.client": "Client / agency",
    "req.clientNone": "None",
    "req.foreignWorkers": "Foreign workers on site",
    "req.foreignWorkersHint": "Adds the work permit (PLKS), FOMEMA and foreign-worker CIDB card items",
    "req.yes": "Yes",
    "req.no": "No",
    "req.heading": "Site entry requirements",
    "req.intro": "What people need before they go on this site: cards for everyone, the client's own passport or entry card, and certificates for the tasks in your worksheet.",
    "req.note": "List checked {date}. It's a guide only. Confirm against your contract and the client's latest requirements.",
    "req.statusNote": "Status shows where each item comes from: LAW, a DOSH GUIDELINE, or CLIENT / INDUSTRY practice.",
    "req.everyoneHeading": "1. Everyone on site",
    "req.everyoneSub": "Needed on every construction site. Items marked “Needed if” depend on contract value or headcount.",
    "req.clientHeading": "2. Client / agency: {client}",
    "req.clientNoneText": "No client chosen. Pick one under Client / agency in the header to add its passport or entry card.",
    "req.tasksHeading": "3. Task certificates for the hazards in this worksheet",
    "req.tasksNone": "No task certificates linked yet. They come from rows added from the hazard library.",
    "req.linkNote": "Certificates follow the library hazard each row was added from, not the text in the row. Blank rows add none.",
    "req.unlinked": "Rows {rows} weren't added from the hazard library, so they add no certificates. Check those rows yourself.",
    "req.unlinkedOne": "Row {rows} wasn't added from the hazard library, so it adds no certificates. Check that row yourself.",
    "req.colItem": "Card / certificate",
    "req.colWho": "Who",
    "req.colIssuedBy": "Issued by",
    "req.colValid": "Valid for",
    "req.colStatus": "Status",
    "req.colBasis": "Basis and what to check",
    "req.colRows": "Rows",
    "req.notConfirmed": "Not confirmed",
    "req.check": "Check:",
    "req.course": "Duration:",
    "req.cf": "Machine CF:",
    "req.sheetName": "Site Entry Requirements"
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
    "confirm.deleteRow": "Padam baris {n}? Tak boleh undo.",
    "confirm.deleteAssessment": "Padam “{title}”? Tak boleh undo.",
    "confirm.unsavedLeave": "Ada perubahan yang belum disimpan. Tekan Batal dan Eksport JSON dulu kalau nak simpan salinan, atau teruskan dan perubahan tu hilang.",
    "confirm.continueAnyway": "Teruskan juga",

    "footer.disclaimer": "Alat bantuan sahaja. Penaksiran mesti disemak dan diluluskan oleh orang yang kompeten. Bukan nasihat undang-undang.",
    "footer.privacy": "Disimpan dalam browser ini sahaja. Eksport JSON untuk backup atau pindah ke peranti lain.",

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

    "hint.administrative": "Ubah cara kerja dibuat",
    "hint.elimination": "Buang hazard terus",
    "hint.engineering": "Asingkan orang daripada hazard",
    "hint.ppe": "Lindungi pekerja dengan PPE",
    "hint.substitution": "Tukar kepada yang kurang bahaya",

    "legend.highRange": "15–25",
    "legend.lowRange": "1–4",
    "legend.mediumRange": "5–12",
    "legend.note": "L = kemungkinan (1–5), S = keterukan (1–5), RMN = L × S. Penilaian semula = risiko selepas kawalan tambahan dibuat. ✓ = pengelasan hazard.",

    "level.high": "Tinggi",
    "level.low": "Rendah",
    "level.medium": "Sederhana",

    "library.add": "Tambah",
    "library.all": "Semua",
    "library.categoryLabel": "Tapis mengikut kategori",
    "library.count": "{n} hazard.",
    "library.countOne": "1 hazard.",
    "library.empty": "Tiada hasil. Cuba perkataan lebih pendek atau kategori lain.",
    "library.hint": "Pilih hazard untuk tambah sebagai baris baru. L dan S tetap anda nilai sendiri. Rujukan undang-undang masuk ke Catatan, jadi semak sama ada ia sesuai dengan tapak anda.",
    "library.searchLabel": "Cari hazard",
    "library.searchPh": "Cari hazard, aktiviti, akibat",
    "library.title": "Pustaka hazard",

    "matrix.axisCols": "Lajur: keterukan",
    "matrix.axisRows": "Baris: kemungkinan",
    "matrix.corner": "L \\ S",
    "matrix.gridHeading": "Matriks risiko",
    "matrix.heading": "Rujukan matriks risiko (JKKP 5 × 5)",
    "matrix.hierarchyHeading": "Hierarki kawalan",
    "matrix.intro": "RMN = Kemungkinan (L) × Keterukan (S). Nilai setiap hazard dengan kawalan yang sedia ada.",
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
    "saved.empty": "Belum ada yang disimpan. Kerja anda disimpan sendiri semasa menaip.",
    "saved.hint": "Disimpan dalam browser ini sahaja. Buka satu untuk sambung kerja.",
    "saved.new": "Mulakan penaksiran baharu",
    "saved.rows": "{n} baris",
    "saved.rowsOne": "1 baris",
    "saved.title": "Penaksiran tersimpan",
    "saved.updated": "Dikemas kini",

    "sheet.addFromLibrary": "Tambah daripada pustaka hazard",
    "sheet.addRow": "Tambah baris",
    "sheet.emptyText": "Tambah baris kosong, atau pilih hazard dari pustaka dan ubah ikut tapak anda.",
    "sheet.emptyTitle": "Belum ada hazard",
    "sheet.heading": "Lembaran kerja penaksiran risiko",
    "sheet.rows": "baris",

    "status.error": "Tidak disimpan",
    "status.saved": "Disimpan",
    "status.saving": "Menyimpan…",

    "toast.deleted": "Penaksiran dipadam.",
    "toast.exported": "{file} dimuat turun.",
    "toast.exportError": "Eksport gagal. Cuba lagi.",
    "toast.importInvalid": "Tak boleh import: bukan fail JSON HIRARC.",
    "toast.importOk": "Penaksiran diimport.",
    "toast.importRead": "Tak boleh import: fail tak dapat dibaca.",
    "toast.importTooLarge": "Tak boleh import: fail terlalu besar.",
    "toast.importTooManyRows": "Tak boleh import: lebih 500 baris.",
    "toast.importVersion": "Tak boleh import: versi fail tak disokong.",
    "toast.newAssessment": "Penaksiran baharu dimulakan.",
    "toast.opened": "Penaksiran dibuka.",
    "toast.rowLimit": "Had baris dicapai ({n} baris).",
    "toast.storageError": "Tak dapat simpan. Storan browser penuh atau dimatikan. Eksport JSON supaya kerja tak hilang.",
    "toast.storageCorrupt": "Penaksiran dalam browser ini tak dapat dibaca. Data asal dah di-backup dan tiada apa ditulis ganti. Eksport JSON untuk simpan kerja anda.",
    "toast.storageCorruptNoBackup": "Penaksiran dalam browser ini tak dapat dibaca atau di-backup, jadi tiada apa disimpan. Eksport JSON untuk simpan kerja anda.",
    "toast.changedElsewhere": "Diubah dalam tab lain. Versi terkini sedang dipaparkan.",
    "toast.changedElsewhereKept": "Diubah dalam tab lain. Suntingan anda di sini belum disimpan. Teruskan edit untuk simpan atas versi lain, atau eksport JSON.",
    "toast.deletedElsewhere": "Dipadam dalam tab lain.",
    "toast.deletedElsewhereKept": "Dipadam dalam tab lain. Suntingan anda di sini belum disimpan. Teruskan edit untuk simpan semula, atau eksport JSON.",

    "toolbar.exportCsv": "Eksport CSV",
    "toolbar.exportJson": "Eksport JSON",
    "toolbar.exportXlsx": "Eksport Excel",
    "toast.inAppExport": "Muat turun biasanya disekat dalam app ini. Jika {file} tiada, tekan ⋯ atau ⋮ di atas, pilih “Open in browser” dan eksport semula.",
    "inapp.title": "Buka halaman ini dalam browser",
    "inapp.body": "Anda membuka pautan ini di dalam app seperti LinkedIn, Facebook atau Instagram. Browser dalaman app itu menyekat muat turun dan Cetak / PDF. Tekan ⋯ atau ⋮ di atas dan pilih “Open in browser” (Buka dalam browser).",
    "xlsx.formTitle": "Pengenalpastian Hazard, Penaksiran Risiko dan Kawalan Risiko (HIRARC)",
    "xlsx.legend": "Tahap risiko (L × S)",
    "xlsx.page": "Muka surat {p} / {n}",
    "toolbar.importJson": "Import JSON",
    "toolbar.label": "Tindakan penaksiran",
    "toolbar.new": "Baharu",
    "toolbar.print": "Cetak / PDF",
    "toolbar.saved": "Penaksiran tersimpan",

    "csv.level": "Tahap risiko",
    "csv.residualLevel": "Tahap risiko semula",
    "csv.residualScore": "RMN semula (L × S)",
    "csv.score": "RMN (L × S)",
    "csv.yes": "Y",

    "req.client": "Klien / agensi",
    "req.clientNone": "Tiada",
    "req.foreignWorkers": "Pekerja asing di tapak",
    "req.foreignWorkersHint": "Menambah item permit kerja (PLKS), FOMEMA dan kad CIDB pekerja asing",
    "req.yes": "Ya",
    "req.no": "Tidak",
    "req.heading": "Keperluan masuk tapak",
    "req.intro": "Apa yang diperlukan sebelum masuk ke tapak ini: kad untuk semua orang, pasport atau kad masuk klien, dan sijil bagi tugas dalam lembaran kerja anda.",
    "req.note": "Senarai disemak pada {date}. Panduan sahaja. Sahkan dengan kontrak anda dan keperluan terkini klien.",
    "req.statusNote": "Status menunjukkan asal setiap item: UNDANG-UNDANG, GARIS PANDUAN JKKP, atau amalan KLIEN / INDUSTRI.",
    "req.everyoneHeading": "1. Semua orang di tapak",
    "req.everyoneSub": "Diperlukan di setiap tapak binaan. Item bertanda “Diperlukan jika” bergantung pada nilai kontrak atau bilangan pekerja.",
    "req.clientHeading": "2. Klien / agensi: {client}",
    "req.clientNoneText": "Tiada klien dipilih. Pilih di bawah Klien / agensi pada bahagian atas untuk menambah pasport atau kad masuknya.",
    "req.tasksHeading": "3. Sijil tugas bagi hazard dalam lembaran kerja ini",
    "req.tasksNone": "Belum ada sijil tugas. Sijil datang daripada baris yang ditambah dari pustaka hazard.",
    "req.linkNote": "Sijil mengikut hazard pustaka asal setiap baris, bukan teks dalam baris. Baris kosong tidak menambah apa-apa.",
    "req.unlinked": "Baris {rows} tidak ditambah dari pustaka hazard, jadi tiada sijil ditambah. Semak baris itu sendiri.",
    "req.unlinkedOne": "Baris {rows} tidak ditambah dari pustaka hazard, jadi tiada sijil ditambah. Semak baris itu sendiri.",
    "req.colItem": "Kad / sijil",
    "req.colWho": "Siapa",
    "req.colIssuedBy": "Dikeluarkan oleh",
    "req.colValid": "Tempoh sah",
    "req.colStatus": "Status",
    "req.colBasis": "Asas dan perkara untuk disemak",
    "req.colRows": "Baris",
    "req.notConfirmed": "Belum disahkan",
    "req.check": "Semak:",
    "req.course": "Tempoh kursus:",
    "req.cf": "PMA mesin:",
    "req.sheetName": "Keperluan Masuk Tapak"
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
