/*
 * HIRARC Generator: DOM wiring. Depends on HIRARC_MATRIX, HIRARC_HAZARDS, HIRARC_REQUIREMENTS,
 * HirarcI18n, HirarcRisk, HirarcStorage, HirarcExport, HirarcXlsx (loaded before this file).
 * All user / imported text is written with textContent or value only.
 */
(function () {
  "use strict";

  var I18n = HirarcI18n, Risk = HirarcRisk, Store = HirarcStorage, Exp = HirarcExport, Xlsx = HirarcXlsx;

  // In-app browsers (LinkedIn, Facebook, Instagram, TikTok, Android WebView...) usually block downloads and print.
  var IN_APP = /LinkedInApp|FBAN|FBAV|FB_IAB|Instagram|Line\/|Twitter|TikTok|musical_ly|BytedanceWebview|Snapchat|; wv\)/i
    .test((typeof navigator !== "undefined" && navigator.userAgent) || "");
  var MATRIX = HIRARC_MATRIX, HAZARDS = HIRARC_HAZARDS, REQ = HIRARC_REQUIREMENTS;
  var t = function (key, vars) { return I18n.t(key, vars); };

  var AUTOSAVE_MS = 400;
  var TOAST_MS = 3000;
  var IMPORT_MAX_BYTES = Store.LIMITS.importBytes;
  var CHECK = "✓";
  var SELECT_FIELDS = ["likelihood", "severity", "residualLikelihood", "residualSeverity"];
  var NEEDS_AUTOGROW = !(window.CSS && CSS.supports && CSS.supports("field-sizing", "content"));

  // Every editable row path (data-field) -> kind. Anything else is ignored.
  var ROW_PATHS = {};
  Store.ROW_TEXT.forEach(function (k) { ROW_PATHS[k] = "text"; });
  Store.HIERARCHY.forEach(function (k) { ROW_PATHS["recommended." + k] = "text"; });
  Store.CLASSES.forEach(function (k) { ROW_PATHS["classification." + k] = "check"; });
  SELECT_FIELDS.forEach(function (k) { ROW_PATHS[k] = "rating"; });
  ROW_PATHS.dueDate = "date";

  function $(id) { return document.getElementById(id); }

  var el = {
    rows: $("rows"), rowCount: $("row-count"), form: $("project-form"),
    status: $("save-status"), toast: $("toast"), savedCount: $("saved-count"),
    fileImport: $("file-import"), tplRow: $("tpl-row"), tplSaved: $("tpl-saved-item"),
    tplHazard: $("tpl-hazard-item"), tplChip: $("tpl-category-chip"),
    matrixPanel: $("matrix-panel"), matrixToggle: $("btn-matrix-toggle"),
    dlgLibrary: $("dlg-library"), libSearch: $("library-search"), libCats: $("library-categories"),
    libCount: $("library-count"), libList: $("library-list"), libEmpty: $("library-empty"),
    dlgSaved: $("dlg-saved"), savedList: $("saved-list"), savedEmpty: $("saved-empty"),
    dlgConfirm: $("dlg-confirm"), confirmMsg: $("confirm-message"), confirmOk: $("btn-confirm-ok"),
    confirmCancel: $("btn-confirm-cancel"),
    client: $("hdr-client"), foreign: $("hdr-foreignWorkers"),
    entryBody: $("entry-body"), entryNote: $("entry-note"), entryRef: $("entry-print-ref")
  };

  // ------------------------------------------------------------------ state
  var store = Store.createStore(function () { return window.localStorage; });
  var current = null;          // the open assessment
  var persisted = false;       // is the open assessment in storage (written or loaded)?
  var conflictElsewhere = false; // changed/deleted in another tab while edited here: do not save until edited again
  var storageErrorShown = false;
  var statusState = "idle";
  var libState = { category: "", query: "" };
  var focusedRowId = null;

  // ------------------------------------------------------------------ helpers
  function rowIndex(id) {
    for (var i = 0; i < current.rows.length; i++) if (current.rows[i].id === id) return i;
    return -1;
  }
  function rowEl(id) { return el.rows.querySelector('tr.ws-row[data-row-id="' + cssEscape(id) + '"]'); }
  function cssEscape(s) { return (window.CSS && CSS.escape) ? CSS.escape(s) : String(s).replace(/[^A-Za-z0-9_-]/g, ""); }
  function mirror(scope, path) { return scope.querySelector('[data-print-for="' + path + '"]'); }
  function setText(node, text) { if (node) node.textContent = text; }

  function getPath(row, path) {
    var p = path.split(".");
    return p.length === 2 ? row[p[0]][p[1]] : row[p[0]];
  }
  function setPath(row, path, value) {
    var p = path.split(".");
    if (p.length === 2) row[p[0]][p[1]] = value; else row[p[0]] = value;
  }

  // Local date-time "DD/MM/YYYY HH:MM" for ISO timestamps.
  function formatDateTime(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    function two(n) { return (n < 10 ? "0" : "") + n; }
    return two(d.getDate()) + "/" + two(d.getMonth() + 1) + "/" + d.getFullYear() + " " + two(d.getHours()) + ":" + two(d.getMinutes());
  }

  function autogrow(ta) {
    if (!NEEDS_AUTOGROW || !ta || ta.tagName !== "TEXTAREA") return;
    ta.style.height = "auto";
    ta.style.height = ta.scrollHeight + "px";
  }

  // ------------------------------------------------------------------ toast + status
  var toastTimer = null;
  // #toast is the only live region (polite); unhide it before setting text so the change is announced.
  function toast(message, tone) {
    if (tone) el.toast.setAttribute("data-tone", tone); else el.toast.removeAttribute("data-tone");
    el.toast.hidden = false;
    el.toast.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.hidden = true; }, TOAST_MS);
  }

  function setStatus(state) {
    statusState = state;
    el.status.setAttribute("data-state", state);
    el.status.textContent = state === "idle" ? "" : t("status." + state);
  }

  // ------------------------------------------------------------------ persistence
  // Error toast text for a failed store write.
  function storageMessage(res) {
    if (res && res.error === "corrupt") return t(res.backupKey ? "toast.storageCorrupt" : "toast.storageCorruptNoBackup");
    return t("toast.storageError");
  }

  // Write the open assessment now. Returns the store result ({ ok, error }).
  function saveNow() {
    if (!current) return { ok: true };
    if (conflictElsewhere) { setStatus("error"); return { ok: false, error: "conflictElsewhere" }; }
    // Stamp only takes effect if the save succeeds, so other-tab checks compare against the stored copy.
    var prevStamp = current.updatedAt;
    current.updatedAt = new Date().toISOString();
    var res = store.save(current);
    if (!res.ok) current.updatedAt = prevStamp;
    if (res.ok) {
      persisted = true;
      store.setCurrentId(current.id);
      storageErrorShown = false;
      setStatus("saved");
      updateSavedCount();
    } else {
      setStatus("error");
      if (!storageErrorShown) { storageErrorShown = true; toast(storageMessage(res), "error"); }
    }
    return res;
  }
  var autosave = Store.debounce(saveNow, AUTOSAVE_MS);
  function changed() { conflictElsewhere = false; setStatus("saving"); autosave(); }

  // Save pending changes now (or retry a failed save). Returns { ok } for the open assessment.
  function flushSave() {
    if (autosave.pending()) return autosave.flush();
    if (conflictElsewhere) return { ok: false, error: "conflictElsewhere" };
    if (statusState === "error") return saveNow();
    return { ok: true };
  }

  function assessmentHasContent(a) {
    if (!a) return false;
    var head = Store.HEADER_KEYS.some(function (k) { return String(a.header[k] || "").trim() !== ""; });
    var site = !!a.header.client || a.header.foreignWorkers === true;
    return head || site || a.rows.some(Store.rowHasContent);
  }

  // Resolves true when it is fine to replace the open assessment: it saved, it is empty,
  // or the user chose to continue without saving.
  function leaveCurrent() {
    var res = flushSave();
    if ((res && res.ok) || !assessmentHasContent(current)) return Promise.resolve(true);
    return confirmDialog(t("confirm.unsavedLeave"), t("confirm.continueAnyway"));
  }

  function updateSavedCount() {
    var n = store.list().length;
    el.savedCount.textContent = n > 0 ? String(n) : "";
  }

  // ------------------------------------------------------------------ header form
  function syncHeaderMirror(key) {
    var val = current.header[key] || "";
    var text = Store.HEADER_DATES.indexOf(key) !== -1 ? Exp.formatDate(val) : val;
    setText(mirror(document, "header." + key), text);
  }

  // Client dropdown: "None" first, then one optgroup per sector. Rebuilt on language change.
  function buildClientOptions() {
    var none = make("option", null, t("req.clientNone"));
    none.value = "";
    var groups = REQ.groups.map(function (g) {
      var og = document.createElement("optgroup");
      og.label = I18n.pick(g.label);
      g.clients.forEach(function (id) {
        var c = REQ.clientById(id);
        if (!c) return;
        var o = make("option", null, I18n.pick(c.name));
        o.value = c.id;
        og.appendChild(o);
      });
      return og;
    });
    el.client.replaceChildren.apply(el.client, [none].concat(groups));
    el.client.value = current ? current.header.client || "" : "";
  }

  function syncSiteMirror() {
    setText(mirror(document, "site.client"), Exp.clientName(current.header.client));
    setText(mirror(document, "site.foreignWorkers"), current.header.foreignWorkers ? t("req.yes") : t("req.no"));
  }

  function renderHeader() {
    Store.HEADER_KEYS.forEach(function (key) {
      var input = el.form.querySelector('[data-header="' + key + '"]');
      if (input) { input.value = current.header[key] || ""; input.removeAttribute("aria-invalid"); }
      syncHeaderMirror(key);
    });
    el.client.value = current.header.client || "";
    el.foreign.checked = current.header.foreignWorkers === true;
    syncSiteMirror();
  }

  // Client dropdown and foreign-workers tick box: stored as an allowed id and a boolean.
  function onSiteInput(target) {
    var h = current.header;
    if (target === el.client) {
      var id = Store.cleanClient(target.value);
      if (h.client === id) return;
      h.client = id;
    } else {
      var on = !!target.checked;
      if (h.foreignWorkers === on) return;
      h.foreignWorkers = on;
    }
    syncSiteMirror();
    renderEntry();
    changed();
  }

  // Date inputs: a partly typed or out-of-range date is flagged (aria-invalid) and the last
  // valid value is kept in the model. Returns the clean value, or null when invalid.
  function readDate(input) {
    var v = input.value;
    var clean = Store.cleanDate(v);
    var invalid = (input.validity && !input.validity.valid) || (v !== "" && clean === "");
    if (invalid) { input.setAttribute("aria-invalid", "true"); return null; }
    input.removeAttribute("aria-invalid");
    return clean;
  }

  function onHeaderInput(e) {
    if (e.target === el.client || e.target === el.foreign) { onSiteInput(e.target); return; }
    var key = e.target.getAttribute("data-header");
    if (!key || Store.HEADER_KEYS.indexOf(key) === -1) return;
    var max = Store.LIMITS.headerText;
    var v = e.target.value;
    if (Store.HEADER_DATES.indexOf(key) !== -1) { v = readDate(e.target); if (v === null) return; }
    else if (v.length > max) { v = v.slice(0, max); e.target.value = v; }
    if (current.header[key] === v) return;
    current.header[key] = v;
    syncHeaderMirror(key);
    if (key === "title" || key === "refNo") renderEntryRef();
    changed();
  }

  // ------------------------------------------------------------------ rows
  function updateBadge(tr, which, l, s) {
    var badge = tr.querySelector('[data-badge="' + which + '"]');
    if (!badge) return;
    var r = Risk.assess(l, s);
    var scoreEl = badge.querySelector(".rb-score"), levelEl = badge.querySelector(".rb-level");
    if (r.score === null) {
      badge.removeAttribute("data-level");
      scoreEl.textContent = "";
      levelEl.textContent = "";
      badge.title = t("risk.notRated");
    } else {
      var word = t("level." + r.level);
      badge.setAttribute("data-level", r.level);
      scoreEl.textContent = String(r.score);
      levelEl.textContent = word;
      badge.title = t("risk.badge", { score: r.score, level: word });
    }
  }

  // Guidance only: show the DOSH descriptor for the chosen L under the justification box.
  function updateLikelihoodHint(tr, l) {
    var hint = tr.querySelector("[data-l-hint]");
    if (!hint) return;
    var d = null;
    for (var i = 0; i < MATRIX.likelihood.length; i++) {
      if (MATRIX.likelihood[i].value === l) { d = MATRIX.likelihood[i]; break; }
    }
    hint.textContent = d ? "L" + d.value + " " + I18n.pick(d.label) + ": " + I18n.pick(d.description) : "";
  }

  function updateBadges(tr, row) {
    updateLikelihoodHint(tr, row.likelihood);
    updateBadge(tr, "risk", row.likelihood, row.severity);
    updateBadge(tr, "residual", row.residualLikelihood, row.residualSeverity);
  }

  function mirrorText(row, path) {
    var kind = ROW_PATHS[path], v = getPath(row, path);
    if (kind === "check") return v ? CHECK : "";
    if (kind === "rating") return v === null || v === undefined ? "" : String(v);
    if (kind === "date") return Exp.formatDate(v);
    return v || "";
  }

  function syncRowMirror(tr, row, path) { setText(mirror(tr, path), mirrorText(row, path)); }

  function fillRow(tr, row) {
    tr.setAttribute("data-row-id", row.id);
    Object.keys(ROW_PATHS).forEach(function (path) {
      var ctl = tr.querySelector('[data-field="' + path + '"]');
      var v = getPath(row, path);
      if (ctl) {
        if (ROW_PATHS[path] === "check") ctl.checked = !!v;
        else ctl.value = (v === null || v === undefined) ? "" : String(v);
        if (ROW_PATHS[path] === "date") ctl.removeAttribute("aria-invalid");
      }
      syncRowMirror(tr, row, path);
    });
    updateBadges(tr, row);
  }

  function buildRow(row) {
    var tr = el.tplRow.content.firstElementChild.cloneNode(true);
    I18n.apply(tr);
    fillRow(tr, row);
    return tr;
  }

  function growAll(scope) {
    if (!NEEDS_AUTOGROW) return;
    var list = scope.querySelectorAll("textarea");
    for (var i = 0; i < list.length; i++) autogrow(list[i]);
  }

  // Renumber, row count, up/down disabled states.
  function updateRowMeta() {
    var trs = el.rows.querySelectorAll("tr.ws-row");
    for (var i = 0; i < trs.length; i++) {
      setText(trs[i].querySelector('[data-field="no"]'), String(i + 1));
      trs[i].querySelector('[data-action="up"]').disabled = i === 0;
      trs[i].querySelector('[data-action="down"]').disabled = i === trs.length - 1;
    }
    el.rowCount.textContent = String(current.rows.length);
    highlightMatrix();
    renderEntry();
  }

  function renderRows() {
    var frag = document.createDocumentFragment();
    current.rows.forEach(function (row) { frag.appendChild(buildRow(row)); });
    el.rows.replaceChildren(frag);
    growAll(el.rows);
    updateRowMeta();
  }

  function onRowInput(e) {
    var target = e.target;
    var path = target.getAttribute && target.getAttribute("data-field");
    if (!path || !Object.prototype.hasOwnProperty.call(ROW_PATHS, path)) return;
    var tr = target.closest("tr.ws-row");
    var idx = tr ? rowIndex(tr.getAttribute("data-row-id")) : -1;
    if (idx === -1) return;
    var row = current.rows[idx];
    var kind = ROW_PATHS[path], value;
    if (kind === "check") value = !!target.checked;
    else if (kind === "rating") value = Store.cleanRating(target.value);
    else if (kind === "date") { value = readDate(target); if (value === null) return; }
    else {
      value = target.value;
      if (value.length > Store.LIMITS.cellText) { value = value.slice(0, Store.LIMITS.cellText); target.value = value; }
    }
    if (getPath(row, path) === value) return;
    setPath(row, path, value);
    syncRowMirror(tr, row, path);
    if (kind === "rating") { updateBadges(tr, row); highlightMatrix(); }
    if (e.type === "input") autogrow(target);
    changed();
  }

  function canAddRow() {
    if (current.rows.length >= Store.LIMITS.rows) {
      toast(t("toast.rowLimit", { n: Store.LIMITS.rows }), "error");
      return false;
    }
    return true;
  }

  // Insert a row model at index (default: end), render it, return its <tr>.
  function insertRow(row, index) {
    var at = (typeof index === "number") ? index : current.rows.length;
    current.rows.splice(at, 0, row);
    var tr = buildRow(row);
    var before = el.rows.querySelectorAll("tr.ws-row")[at] || null;
    el.rows.insertBefore(tr, before);
    growAll(tr);
    updateRowMeta();
    changed();
    return tr;
  }

  function focusFirstField(tr) {
    var ta = tr && tr.querySelector("textarea");
    if (ta) { ta.focus(); if (tr.scrollIntoView) tr.scrollIntoView({ block: "nearest" }); }
  }

  function addBlankRow() {
    if (!canAddRow()) return;
    focusFirstField(insertRow(Store.emptyRow()));
  }

  function moveRow(tr, dir) {
    var idx = rowIndex(tr.getAttribute("data-row-id"));
    var to = idx + dir;
    if (idx === -1 || to < 0 || to >= current.rows.length) return;
    var row = current.rows.splice(idx, 1)[0];
    current.rows.splice(to, 0, row);
    if (dir < 0) el.rows.insertBefore(tr, tr.previousElementSibling);
    else el.rows.insertBefore(tr, tr.nextElementSibling ? tr.nextElementSibling.nextElementSibling : null);
    updateRowMeta();
    // Keep focus on the same button, or its sibling when it became disabled.
    var same = tr.querySelector('[data-action="' + (dir < 0 ? "up" : "down") + '"]');
    var other = tr.querySelector('[data-action="' + (dir < 0 ? "down" : "up") + '"]');
    (same.disabled ? other : same).focus();
    changed();
  }

  function duplicateRow(tr) {
    if (!canAddRow()) return;
    var idx = rowIndex(tr.getAttribute("data-row-id"));
    if (idx === -1) return;
    var copy = insertRow(Store.duplicateRow(current.rows[idx]), idx + 1);
    var btn = copy.querySelector('[data-action="duplicate"]');
    if (btn) btn.focus();
  }

  function deleteRow(tr) {
    var idx = rowIndex(tr.getAttribute("data-row-id"));
    if (idx === -1) return;
    var proceed = Store.rowHasContent(current.rows[idx])
      ? confirmDialog(t("confirm.deleteRow", { n: idx + 1 }))
      : Promise.resolve(true);
    proceed.then(function (yes) {
      if (!yes) { var btn = tr.querySelector('[data-action="delete"]'); if (btn && tr.isConnected) btn.focus(); return; }
      var i = rowIndex(tr.getAttribute("data-row-id"));
      if (i === -1) return;
      var next = tr.nextElementSibling || tr.previousElementSibling;
      current.rows.splice(i, 1);
      tr.remove();
      updateRowMeta();
      changed();
      var focusTo = next && next.querySelector('[data-action="delete"]');
      (focusTo || $("btn-add-row")).focus();
    });
  }

  function onRowClick(e) {
    var btn = e.target.closest("button[data-action]");
    if (!btn || !el.rows.contains(btn) || btn.disabled) return;
    var tr = btn.closest("tr.ws-row");
    var action = btn.getAttribute("data-action");
    if (action === "up") moveRow(tr, -1);
    else if (action === "down") moveRow(tr, 1);
    else if (action === "duplicate") duplicateRow(tr);
    else if (action === "delete") deleteRow(tr);
  }

  // ------------------------------------------------------------------ matrix panel
  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function renderMatrix() {
    var lang = I18n.getLang();
    var pick = function (o) { return I18n.pick(o, lang); };

    // Grid: rows likelihood 5 -> 1, columns severity 1 -> 5.
    var sev = MATRIX.severity.slice().sort(function (a, b) { return a.value - b.value; });
    var lik = MATRIX.likelihood.slice().sort(function (a, b) { return b.value - a.value; });
    var table = make("table", "matrix");
    var thead = make("thead"), htr = make("tr");
    var corner = make("th", "mx-corner", t("matrix.corner"));
    corner.setAttribute("scope", "col");
    htr.appendChild(corner);
    sev.forEach(function (s) {
      var th = make("th", "mx-axis");
      th.setAttribute("scope", "col");
      th.appendChild(make("span", "mx-num", String(s.value)));
      th.appendChild(make("span", "mx-label", pick(s.label)));
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    var tbody = make("tbody");
    lik.forEach(function (l) {
      var tr = make("tr");
      var th = make("th", "mx-axis");
      th.setAttribute("scope", "row");
      th.appendChild(make("span", "mx-num", String(l.value)));
      th.appendChild(make("span", "mx-label", pick(l.label)));
      tr.appendChild(th);
      sev.forEach(function (s) {
        var score = Risk.score(l.value, s.value);
        var lv = Risk.level(score);
        var td = make("td", "mx-cell", String(score));
        td.setAttribute("data-level", lv);
        td.setAttribute("data-l", String(l.value));
        td.setAttribute("data-s", String(s.value));
        td.title = "L" + l.value + " × S" + s.value + " = " + score + " (" + t("level." + lv) + ")";
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(thead);
    table.appendChild(tbody);
    $("matrix-grid").replaceChildren(table);

    // Bands.
    var bands = MATRIX.levels.map(function (lv) {
      var li = make("li", "mx-band");
      li.setAttribute("data-level", lv.key);
      var badge = make("span", "risk-badge");
      badge.setAttribute("data-level", lv.key);
      badge.appendChild(make("span", "rb-score", lv.min + "–" + lv.max));
      badge.appendChild(document.createTextNode(" "));
      badge.appendChild(make("span", "rb-level", t("level." + lv.key)));
      li.appendChild(badge);
      li.appendChild(make("p", "mx-band-action", pick(lv.action)));
      return li;
    });
    $("matrix-levels").replaceChildren.apply($("matrix-levels"), bands);

    // Descriptors.
    function descList(items) {
      return items.slice().sort(function (a, b) { return b.value - a.value; }).map(function (it) {
        var div = make("div", "mx-desc-item");
        var dt = make("dt");
        dt.appendChild(make("span", "mx-num", String(it.value)));
        dt.appendChild(document.createTextNode(" "));
        dt.appendChild(make("span", "mx-desc-label", pick(it.label)));
        div.appendChild(dt);
        div.appendChild(make("dd", null, pick(it.description)));
        return div;
      });
    }
    $("matrix-likelihood").replaceChildren.apply($("matrix-likelihood"), descList(MATRIX.likelihood));
    $("matrix-severity").replaceChildren.apply($("matrix-severity"), descList(MATRIX.severity));

    var hier = MATRIX.hierarchy.map(function (h) {
      var li = make("li", "mx-hier-item");
      li.appendChild(make("span", "mx-hier-label", pick(h.label)));
      li.appendChild(make("span", "mx-hier-hint", pick(h.hint)));
      return li;
    });
    $("matrix-hierarchy").replaceChildren.apply($("matrix-hierarchy"), hier);
    $("matrix-source").textContent = pick(MATRIX.source);
    highlightMatrix();
  }

  // Mark the matrix cell for the focused row's L/S.
  function highlightMatrix() {
    var cells = document.querySelectorAll("#matrix-grid .mx-cell.is-current");
    for (var i = 0; i < cells.length; i++) cells[i].classList.remove("is-current");
    if (!focusedRowId || !current) return;
    var idx = rowIndex(focusedRowId);
    if (idx === -1) return;
    var row = current.rows[idx];
    if (Risk.score(row.likelihood, row.severity) === null) return;
    var cell = document.querySelector('#matrix-grid .mx-cell[data-l="' + row.likelihood + '"][data-s="' + row.severity + '"]');
    if (cell) cell.classList.add("is-current");
  }

  function toggleMatrix() {
    var open = !el.matrixPanel.classList.contains("is-open");
    el.matrixPanel.classList.toggle("is-open", open);
    el.matrixToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  // ------------------------------------------------------------------ site entry requirements
  // One table per group. Status is always printed as words; kind only changes the frame style.
  var ENTRY_COLS = ["req.colItem", "req.colWho", "req.colIssuedBy", "req.colValid", "req.colStatus", "req.colBasis"];

  function entryLine(cls, label, text) {
    var p = make("span", cls);
    if (label) { p.appendChild(make("span", "entry-line-label", label)); p.appendChild(document.createTextNode(" ")); }
    p.appendChild(document.createTextNode(text));
    return p;
  }

  function entryCell(tr, colKey, nodes) {
    var td = make("td");
    td.setAttribute("data-label", t(colKey));
    nodes.forEach(function (n) { if (n) td.appendChild(n); });
    tr.appendChild(td);
    return td;
  }

  function entryRow(it, rows) {
    var pick = function (o) { return o ? I18n.pick(o) : ""; };
    var tr = make("tr");
    tr.setAttribute("data-kind", it.status.kind);
    var name = [];
    if (it.task) name.push(make("span", "entry-task", pick(it.task)));
    name.push(make("span", "entry-name", pick(it.name)));
    if (it.condition) name.push(make("span", "entry-cond", pick(it.condition)));
    entryCell(tr, "req.colItem", name).className = "entry-c-item";
    entryCell(tr, "req.colWho", [make("span", null, pick(it.who) || "–")]);
    entryCell(tr, "req.colIssuedBy", [
      make("span", null, pick(it.issuedBy) || "–"),
      it.duration ? entryLine("entry-sub", t("req.course"), pick(it.duration)) : null
    ]);
    var valid = it.validFor ? pick(it.validFor) : (it.check ? t("req.notConfirmed") : "–");
    entryCell(tr, "req.colValid", [make("span", it.validFor ? null : "entry-muted", valid)]);
    var badge = make("span", "entry-status", pick(it.status.label));
    badge.setAttribute("data-kind", it.status.kind);
    entryCell(tr, "req.colStatus", [badge]);
    entryCell(tr, "req.colBasis", [
      it.basis ? make("span", "entry-basis", pick(it.basis)) : null,
      it.check ? entryLine("entry-check", t("req.check"), pick(it.check)) : null,
      it.plantCf ? entryLine("entry-cf", t("req.cf"), pick(it.plantCf)) : null
    ]).className = "entry-c-basis";
    if (rows) entryCell(tr, "req.colRows", [make("span", null, rows.join(", "))]).className = "entry-c-rows";
    return tr;
  }

  function entryTable(items, withRows) {
    var table = make("table", "entry-table");
    var thead = make("thead"), htr = make("tr");
    ENTRY_COLS.concat(withRows ? ["req.colRows"] : []).forEach(function (k) {
      var th = make("th", null, t(k));
      th.setAttribute("scope", "col");
      htr.appendChild(th);
    });
    thead.appendChild(htr);
    var tbody = make("tbody");
    items.forEach(function (x) { tbody.appendChild(withRows ? entryRow(x.item, x.rows) : entryRow(x)); });
    table.appendChild(thead);
    table.appendChild(tbody);
    return table;
  }

  function entryGroup(cls, heading, parts) {
    var div = make("div", "entry-group " + cls);
    div.appendChild(make("h3", "entry-sub-heading", heading));
    parts.forEach(function (p) { if (p) div.appendChild(p); });
    return div;
  }

  function renderEntryRef() {
    var h = current.header;
    var bits = ["HIRARC – " + ((h.title || "").trim() || t("common.untitled"))];
    if ((h.refNo || "").trim()) bits.push(h.refNo.trim());
    el.entryRef.textContent = bits.join(" / ");
  }

  function renderEntry() {
    if (!current) return;
    var list = REQ.checklist(current);
    el.entryNote.textContent = t("req.note", { date: Exp.formatDate(list.checked) });
    renderEntryRef();

    var everyone = entryGroup("entry-group--everyone", t("req.everyoneHeading"), [
      make("p", "entry-group-note", t("req.everyoneSub")),
      entryTable(list.everyone, false)
    ]);

    var clientLabel = list.client ? I18n.pick(list.client.name) : t("req.clientNone");
    var clientParts = [];
    if (!list.client) clientParts.push(make("p", "entry-group-note", t("req.clientNoneText")));
    if (list.client && list.client.note) clientParts.push(make("p", "entry-group-note entry-check", I18n.pick(list.client.note)));
    if (list.clientItems.length) clientParts.push(entryTable(list.clientItems, false));
    var client = entryGroup("entry-group--client", t("req.clientHeading", { client: clientLabel }), clientParts);

    var taskParts = [make("p", "entry-group-note", t("req.linkNote"))];
    if (list.unlinkedRows.length) {
      var key = list.unlinkedRows.length === 1 ? "req.unlinkedOne" : "req.unlinked";
      taskParts.push(make("p", "entry-group-note entry-check", t(key, { rows: list.unlinkedRows.join(", ") })));
    }
    if (list.tasks.length) taskParts.push(entryTable(list.tasks, true));
    else taskParts.push(make("p", "entry-group-note entry-muted", t("req.tasksNone")));
    var tasks = entryGroup("entry-group--tasks", t("req.tasksHeading"), taskParts);

    el.entryBody.replaceChildren(everyone, client, tasks);
  }

  // ------------------------------------------------------------------ dialogs
  var openers = new WeakMap();

  // opener: the control to refocus on close (buttons are not focused by click in every browser).
  function openDialog(dlg, opener) {
    openers.set(dlg, opener || document.activeElement);
    dlg.showModal(); // <dialog> is required (all supported browsers have it)
  }

  function restoreFocus(dlg) {
    var opener = openers.get(dlg);
    openers.delete(dlg);
    if (dlg.dataset.skipRestore === "1") { delete dlg.dataset.skipRestore; return; }
    if (opener && opener.isConnected && typeof opener.focus === "function") opener.focus();
  }

  function closeDialog(dlg, skipRestore) {
    if (skipRestore) dlg.dataset.skipRestore = "1";
    if (dlg.open) dlg.close();
  }

  // Resolves true only when the user presses the OK button.
  function confirmDialog(message, okLabel) {
    return new Promise(function (resolve) {
      var dlg = el.dlgConfirm;
      dlg.returnValue = "";
      el.confirmMsg.textContent = message;
      el.confirmOk.textContent = okLabel || t("common.confirmDelete");
      dlg.addEventListener("close", function onClose() {
        dlg.removeEventListener("close", onClose);
        resolve(dlg.returnValue === "ok");
      });
      openDialog(dlg);
      el.confirmCancel.focus();
    });
  }

  // ------------------------------------------------------------------ hazard library
  var categories = (function () {
    var seen = {}, list = [];
    HAZARDS.forEach(function (h) {
      var key = h.category.en;
      if (!seen[key]) { seen[key] = true; list.push({ key: key, label: h.category }); }
    });
    return list;
  }());

  function fold(s) {
    s = String(s || "").toLowerCase();
    return s.normalize ? s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "") : s;
  }

  // Search text covers both languages so either works.
  var searchIndex = HAZARDS.map(function (h) {
    return fold(["category", "activity", "hazard", "effect", "existingControls"].map(function (f) {
      return h[f].en + " " + h[f].ms;
    }).join(" "));
  });

  function filteredHazards() {
    var words = fold(libState.query).split(/\s+/).filter(Boolean);
    return HAZARDS.filter(function (h, i) {
      if (libState.category && h.category.en !== libState.category) return false;
      return words.every(function (w) { return searchIndex[i].indexOf(w) !== -1; });
    });
  }

  function renderChips() {
    var all = [{ key: "", text: t("library.all") }].concat(categories.map(function (c) {
      return { key: c.key, text: I18n.pick(c.label) };
    }));
    var chips = all.map(function (c) {
      var b = el.tplChip.content.firstElementChild.cloneNode(true);
      b.setAttribute("data-category", c.key);
      b.setAttribute("aria-pressed", c.key === libState.category ? "true" : "false");
      b.textContent = c.text;
      return b;
    });
    el.libCats.replaceChildren.apply(el.libCats, chips);
  }

  function renderLibraryList() {
    var list = filteredHazards();
    var items = list.map(function (h) {
      var li = el.tplHazard.content.firstElementChild.cloneNode(true);
      I18n.apply(li);
      li.setAttribute("data-hazard-id", h.id);
      ["category", "hazard", "effect", "activity", "legalRef"].forEach(function (f) {
        setText(li.querySelector('[data-field="' + f + '"]'), I18n.pick(h[f]));
      });
      return li;
    });
    el.libList.replaceChildren.apply(el.libList, items);
    el.libEmpty.hidden = list.length > 0;
    el.libCount.textContent = list.length === 1 ? t("library.countOne") : t("library.count", { n: list.length });
  }

  function renderLibrary() { renderChips(); renderLibraryList(); }

  function openLibrary(e) {
    renderLibrary();
    openDialog(el.dlgLibrary, e && e.currentTarget);
    el.libSearch.focus();
  }

  function hazardToRow(h) {
    var lang = I18n.getLang();
    var p = function (o) { return I18n.pick(o, lang); };
    var row = Store.emptyRow();
    row.activity = p(h.activity);
    row.hazard = p(h.hazard);
    row.effect = p(h.effect);
    row.existingControls = p(h.existingControls);
    Store.CLASSES.forEach(function (k) { row.classification[k] = h.classification.indexOf(k) !== -1; });
    Store.HIERARCHY.forEach(function (k) { row.recommended[k] = p(h.recommended[k]); });
    row.remarks = p(h.legalRef); // the reference form uses Catatan for the legal basis
    row.sourceHazardId = h.id;   // links the row to task certificates in the site entry panel
    return row;
  }

  function pickHazard(id) {
    var h = null;
    for (var i = 0; i < HAZARDS.length; i++) if (HAZARDS[i].id === id) { h = HAZARDS[i]; break; }
    if (!h || !canAddRow()) return;
    var tr = insertRow(hazardToRow(h));
    closeDialog(el.dlgLibrary, true);
    focusFirstField(tr);
  }

  // ------------------------------------------------------------------ saved assessments
  function displayTitle(a) { return (a.header.title || "").trim() || t("common.untitled"); }

  function renderSaved() {
    var list = store.list();
    var items = list.map(function (a) {
      var li = el.tplSaved.content.firstElementChild.cloneNode(true);
      I18n.apply(li);
      li.setAttribute("data-id", a.id);
      if (a.id === current.id) li.setAttribute("aria-current", "true");
      setText(li.querySelector('[data-field="title"]'), displayTitle(a));
      setText(li.querySelector('[data-field="company"]'), (a.header.company || "").trim() || "–");
      var n = a.rows.length;
      setText(li.querySelector('[data-field="rowCount"]'), n === 1 ? t("saved.rowsOne") : t("saved.rows", { n: n }));
      var time = li.querySelector('[data-field="updatedAt"]');
      time.setAttribute("datetime", a.updatedAt);
      time.textContent = formatDateTime(a.updatedAt);
      return li;
    });
    el.savedList.replaceChildren.apply(el.savedList, items);
    el.savedEmpty.hidden = list.length > 0;
    el.savedCount.textContent = list.length > 0 ? String(list.length) : "";
  }

  function openSaved(e) {
    flushSave();
    renderSaved();
    openDialog(el.dlgSaved, e && e.currentTarget);
    var first = el.savedList.querySelector('[data-action="open"]');
    (first || $("btn-saved-new")).focus();
  }

  // Replace the open assessment without saving it first (callers decide).
  function switchTo(a) {
    autosave.cancel();
    current = a;
    persisted = store.has(a.id);
    conflictElsewhere = false;
    storageErrorShown = false;
    focusedRowId = null;
    store.setCurrentId(a.id);
    renderAll();
    setStatus("idle");
  }

  // Used by New / Open: saves the open assessment first and asks before leaving unsaved work.
  // Resolves true when the assessment was opened.
  function openAssessment(a) {
    return leaveCurrent().then(function (yes) {
      if (yes) switchTo(a);
      return yes;
    });
  }

  function newAssessment() {
    return openAssessment(Store.emptyAssessment()).then(function (yes) {
      if (yes) toast(t("toast.newAssessment"), "success");
      return yes;
    });
  }

  function onSavedClick(e) {
    var btn = e.target.closest("button[data-action]");
    if (!btn) return;
    var li = btn.closest("li.saved-item");
    var id = li && li.getAttribute("data-id");
    if (!id) return;
    var a = store.get(id);
    if (!a) { renderSaved(); return; }
    if (btn.getAttribute("data-action") === "open") {
      var go = id === current.id ? Promise.resolve(true) : openAssessment(a);
      go.then(function (yes) {
        if (!yes) return;
        if (id !== current.id || a === current) toast(t("toast.opened"), "success");
        closeDialog(el.dlgSaved, true);
        $("hdr-title").focus();
      });
    } else if (btn.getAttribute("data-action") === "delete") {
      confirmDialog(t("confirm.deleteAssessment", { title: displayTitle(a) })).then(function (yes) {
        if (!yes) { btn.focus(); return; }
        var res = store.remove(id);
        if (!res.ok) { toast(storageMessage(res), "error"); return; }
        if (id === current.id) autosave.cancel(); // only drop pending edits once the delete succeeded
        if (id === current.id) {
          var rest = store.list();
          switchTo(rest.length ? rest[0] : Store.emptyAssessment()); // deliberate delete: no save guard
        }
        renderSaved();
        updateSavedCount();
        toast(t("toast.deleted"), "success");
        var focusTo = el.savedList.querySelector('[data-action="open"]') || $("btn-saved-new");
        focusTo.focus();
      });
    }
  }

  // ------------------------------------------------------------------ export / import / print
  function refreshMirrors() {
    Store.HEADER_KEYS.forEach(syncHeaderMirror);
    syncSiteMirror();
    current.rows.forEach(function (row) {
      var tr = rowEl(row.id);
      if (!tr) return;
      Object.keys(ROW_PATHS).forEach(function (path) { syncRowMirror(tr, row, path); });
    });
  }

  function exportFile(kind) {
    flushSave();
    try {
      var name, text, mime;
      if (kind === "xlsx") {
        text = Xlsx.buildXlsx(current, I18n.getLang());
        name = Exp.fileName(current, "xlsx");
        mime = Xlsx.MIME;
      } else if (kind === "csv") {
        text = Exp.buildCsv(current, I18n.getLang());
        name = Exp.fileName(current, "csv");
        mime = "text/csv;charset=utf-8";
      } else {
        text = Exp.buildJson(current);
        name = Exp.fileName(current, "json");
        mime = "application/json;charset=utf-8";
      }
      Exp.download(text, name, mime);
      if (IN_APP) toast(t("toast.inAppExport", { file: name }), "error");
      else toast(t("toast.exported", { file: name }), "success");
    } catch (err) {
      toast(t("toast.exportError"), "error");
    }
  }

  function readFileText(file) {
    if (typeof file.text === "function") return file.text();
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onload = function () { resolve(String(fr.result)); };
      fr.onerror = function () { reject(fr.error); };
      fr.readAsText(file);
    });
  }

  var IMPORT_ERRORS = { tooLarge: "toast.importTooLarge", tooManyRows: "toast.importTooManyRows",
    schemaVersion: "toast.importVersion" };

  function onImportFile() {
    var file = el.fileImport.files && el.fileImport.files[0];
    el.fileImport.value = "";
    if (!file) return;
    if (file.size > IMPORT_MAX_BYTES) { toast(t("toast.importTooLarge"), "error"); return; }
    readFileText(file).then(function (text) {
      var res = Store.parseImport(text);
      if (!res.ok) { toast(t(IMPORT_ERRORS[res.error] || "toast.importInvalid"), "error"); return; }
      var a = res.assessment;
      return leaveCurrent().then(function (yes) {
        if (!yes) return;
        // Never silently overwrite an existing assessment (readable or not).
        while (store.hasKey(a.id) || a.id === current.id) a.id = Store.newId();
        var saved = store.save(a);
        switchTo(a);
        if (!saved.ok) {
          setStatus("error");
          storageErrorShown = true;
          toast(storageMessage(saved), "error");
          return;
        }
        persisted = true;
        setStatus("saved");
        toast(t("toast.importOk"), "success");
      });
    }, function () {
      toast(t("toast.importRead"), "error");
    });
  }

  function printSheet() {
    refreshMirrors();
    window.print();
  }

  // ------------------------------------------------------------------ language
  function setLanguage(lang, remember) {
    I18n.setLang(lang);
    if (remember) I18n.storeLang(lang);
    document.documentElement.lang = I18n.getLang();
    I18n.apply(document.body);
    var btns = document.querySelectorAll("#lang-toggle .lang-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-lang") === I18n.getLang() ? "true" : "false");
    }
    // Re-render JS-generated text.
    var trs = el.rows.querySelectorAll("tr.ws-row");
    for (var j = 0; j < trs.length; j++) {
      var idx = rowIndex(trs[j].getAttribute("data-row-id"));
      if (idx !== -1) updateBadges(trs[j], current.rows[idx]);
    }
    renderMatrix();
    buildClientOptions();
    syncSiteMirror();
    renderEntry();
    if (el.dlgLibrary.open) renderLibrary();
    if (el.dlgSaved.open) renderSaved();
    setStatus(statusState);
  }

  // ------------------------------------------------------------------ other tabs
  // Another tab wrote the assessments key (or cleared storage). Refresh the list; if the open
  // assessment changed or was deleted there, reload it when there are no local edits, otherwise
  // keep the local edits unsaved until the user edits again. A deleted assessment is never
  // written back without a new edit.
  function onStorageEvent(e) {
    if (e.key !== null && e.key !== Store.KEYS.assessments) return;
    updateSavedCount();
    if (el.dlgSaved.open) renderSaved();
    if (!current || !persisted || conflictElsewhere) return;
    if (store.health() === "corrupt") return; // the next save backs it up and warns
    var local = autosave.pending() || statusState === "error";
    var stored = store.get(current.id);
    if (!store.hasKey(current.id)) {
      if (local) {
        autosave.cancel();
        conflictElsewhere = true;
        setStatus("error");
        toast(t("toast.deletedElsewhereKept"), "error");
      } else {
        var rest = store.list();
        switchTo(rest.length ? rest[0] : Store.emptyAssessment());
        toast(t("toast.deletedElsewhere"));
      }
    } else if (!stored || stored.updatedAt !== current.updatedAt) {
      if (local || !stored) {
        autosave.cancel();
        conflictElsewhere = true;
        setStatus("error");
        toast(t("toast.changedElsewhereKept"), "error");
      } else {
        switchTo(stored);
        setStatus("saved");
        toast(t("toast.changedElsewhere"));
      }
    } else {
      return;
    }
    if (el.dlgSaved.open) renderSaved();
  }

  // ------------------------------------------------------------------ render + init
  function renderAll() {
    renderHeader();
    renderRows();
    updateSavedCount();
  }

  function loadInitial() {
    var id = store.getCurrentId();
    var a = id ? store.get(id) : null;
    if (a) { current = a; persisted = true; }
    else { current = Store.emptyAssessment(); persisted = false; store.setCurrentId(current.id); }
  }

  function bind() {
    el.form.addEventListener("submit", function (e) { e.preventDefault(); });
    el.form.addEventListener("input", onHeaderInput);
    el.form.addEventListener("change", onHeaderInput);
    el.form.addEventListener("focusout", onHeaderInput); // a partly typed date fires no input/change

    el.rows.addEventListener("input", onRowInput);
    el.rows.addEventListener("change", onRowInput);
    el.rows.addEventListener("focusout", onRowInput); // a partly typed date fires no input/change
    el.rows.addEventListener("click", onRowClick);
    el.rows.addEventListener("focusin", function (e) {
      var tr = e.target.closest("tr.ws-row");
      var id = tr ? tr.getAttribute("data-row-id") : null;
      if (id !== focusedRowId) { focusedRowId = id; highlightMatrix(); }
    });

    $("btn-add-row").addEventListener("click", addBlankRow);
    $("btn-add-from-library").addEventListener("click", openLibrary);
    $("btn-new").addEventListener("click", function () {
      newAssessment().then(function (yes) { if (yes) $("hdr-title").focus(); });
    });
    $("btn-saved").addEventListener("click", openSaved);
    $("btn-print").addEventListener("click", printSheet);
    $("btn-export-xlsx").addEventListener("click", function () { exportFile("xlsx"); });
    if (IN_APP) {
      $("inapp-note").hidden = false;
      $("inapp-close").addEventListener("click", function () { $("inapp-note").hidden = true; });
    }
    $("btn-export-csv").addEventListener("click", function () { exportFile("csv"); });
    $("btn-export-json").addEventListener("click", function () { exportFile("json"); });
    $("btn-import-json").addEventListener("click", function () { el.fileImport.value = ""; el.fileImport.click(); });
    el.fileImport.addEventListener("change", onImportFile);
    el.matrixToggle.addEventListener("click", toggleMatrix);

    $("lang-toggle").addEventListener("click", function (e) {
      var b = e.target.closest(".lang-btn");
      if (b) setLanguage(b.getAttribute("data-lang"), true);
    });

    // Library dialog.
    $("btn-library-close").addEventListener("click", function () { closeDialog(el.dlgLibrary); });
    el.libSearch.addEventListener("input", function () { libState.query = el.libSearch.value; renderLibraryList(); });
    el.libCats.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      libState.category = chip.getAttribute("data-category") || "";
      var chips = el.libCats.querySelectorAll(".chip");
      for (var i = 0; i < chips.length; i++) {
        chips[i].setAttribute("aria-pressed", chips[i] === chip ? "true" : "false");
      }
      renderLibraryList();
    });
    el.libList.addEventListener("click", function (e) {
      var btn = e.target.closest('[data-action="pick"]');
      var li = btn && btn.closest("li.hz-item");
      if (li) pickHazard(li.getAttribute("data-hazard-id"));
    });

    // Saved dialog.
    $("btn-saved-close").addEventListener("click", function () { closeDialog(el.dlgSaved); });
    $("btn-saved-new").addEventListener("click", function () {
      newAssessment().then(function (yes) {
        if (!yes) return;
        closeDialog(el.dlgSaved, true);
        $("hdr-title").focus();
      });
    });
    el.savedList.addEventListener("click", onSavedClick);

    // Focus return + backdrop click for the list dialogs.
    [el.dlgLibrary, el.dlgSaved, el.dlgConfirm].forEach(function (dlg) {
      dlg.addEventListener("close", function () { restoreFocus(dlg); });
    });
    [el.dlgLibrary, el.dlgSaved].forEach(function (dlg) {
      dlg.addEventListener("click", function (e) {
        if (e.target !== dlg) return;
        var r = dlg.getBoundingClientRect();
        var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!inside) closeDialog(dlg);
      });
    });

    // Save before the page goes away; refresh print mirrors on Ctrl+P.
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") flushSave(); });
    window.addEventListener("pagehide", flushSave);
    window.addEventListener("beforeprint", refreshMirrors);
    window.addEventListener("storage", onStorageEvent);
  }

  function init() {
    var lang = I18n.detect(I18n.loadStoredLang(), navigator.language);
    loadInitial();
    bind();
    buildClientOptions();
    renderAll();
    setLanguage(lang, false); // applies i18n, renders matrix and badges
    setStatus(persisted ? "saved" : "idle");
  }

  init();
}());
