/*
 * Assessment model: creation, validation/normalisation, and localStorage persistence.
 * normalize() is pure and idempotent: unknown fields are dropped, strings are coerced and
 * truncated, ratings are coerced to 1-5 or null. Used for loaded AND imported data.
 * Fields added later (header.client, header.foreignWorkers, row.sourceHazardId) default when
 * missing, so older saves and JSON files still load without a schema change.
 * Browser global: HirarcStorage. Node: module.exports.
 */
var HirarcStorage = (function () {
  "use strict";

  var nodeReq = (typeof require === "function") ? require : null;
  var Req = (typeof HIRARC_REQUIREMENTS !== "undefined") ? HIRARC_REQUIREMENTS : nodeReq("./data/requirements.js");

  var SCHEMA_VERSION = 1;
  var KEYS = { assessments: "hirarc.assessments.v1", currentId: "hirarc.currentId",
    corruptPrefix: "hirarc.assessments.v1.corrupt-" };
  var LIMITS = {
    rows: 500,            // max rows per assessment
    headerText: 500,      // max chars per header field
    cellText: 5000,       // max chars per row text field
    importBytes: 5 * 1024 * 1024 // max size of an imported file / JSON text
  };

  var HEADER_TEXT = ["company", "department", "location", "preparedBy", "approvedName",
    "approvedPosition", "refNo", "title"];
  var HEADER_DATES = ["assessmentDate", "reviewDate", "approvedDate"];
  var HEADER_KEYS = ["company", "department", "location", "assessmentDate", "reviewDate", "preparedBy",
    "approvedName", "approvedPosition", "approvedDate", "refNo", "title"];
  // Site entry: client / agency id (from HIRARC_REQUIREMENTS, "" = none) and a foreign-workers flag.
  var HEADER_CLIENT = "client";
  var HEADER_FLAGS = ["foreignWorkers"];
  var CLASSES = ["physical", "chemical", "biological", "ergonomic", "psychosocial"];
  var HIERARCHY = ["elimination", "substitution", "engineering", "administrative", "ppe"];
  var ROW_TEXT = ["activity", "hazard", "effect", "existingControls", "likelihoodJustification", "pic", "remarks"];
  var ROW_RATINGS = ["likelihood", "severity", "residualLikelihood", "residualSeverity"];

  var ID_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
  var DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

  function hasOwn(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function isPlainObject(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }

  // Random id; uses crypto when available (file:// may not be a secure context for randomUUID).
  function newId() {
    var c = (typeof crypto !== "undefined") ? crypto : null;
    if (c && typeof c.randomUUID === "function") {
      try { return c.randomUUID(); } catch (e) { /* fall through */ }
    }
    var bytes = new Array(16);
    if (c && typeof c.getRandomValues === "function") {
      var arr = new Uint8Array(16);
      c.getRandomValues(arr);
      for (var i = 0; i < 16; i++) bytes[i] = arr[i];
    } else {
      for (var j = 0; j < 16; j++) bytes[j] = Math.floor(Math.random() * 256);
    }
    return bytes.map(function (b) { return (b < 16 ? "0" : "") + b.toString(16); }).join("");
  }

  function isValidId(v) { return typeof v === "string" && ID_RE.test(v); }

  // Known client / agency id, else "" (none).
  function cleanClient(v) { return (Req && Req.isClientId(v)) ? v : ""; }

  // "YYYY-MM-DD" that is a real calendar date, else "".
  function cleanDate(v) {
    if (typeof v !== "string") return "";
    var m = DATE_RE.exec(v.trim());
    if (!m) return "";
    var y = +m[1], mo = +m[2], d = +m[3];
    if (y < 1900 || y > 2999 || mo < 1 || mo > 12 || d < 1) return "";
    var days = [31, (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    return d <= days[mo - 1] ? m[0] : "";
  }

  // Coerce to string: numbers/booleans become text, other types become "".
  // Line endings are unified, control characters (except tab/newline) removed, length capped.
  function cleanText(v, max) {
    var s;
    if (typeof v === "string") s = v;
    else if (typeof v === "number" && isFinite(v)) s = String(v);
    else if (typeof v === "boolean") s = v ? "true" : "false";
    else return "";
    s = s.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
    return s.length > max ? s.slice(0, max) : s;
  }

  // Integer 1-5 (number or numeric string), else null.
  function cleanRating(v) {
    var n = (typeof v === "string" && /^\s*[1-5]\s*$/.test(v)) ? parseInt(v, 10) : v;
    return (typeof n === "number" && n % 1 === 0 && n >= 1 && n <= 5) ? n : null;
  }

  function cleanBool(v) { return v === true || v === 1 || v === "true" || v === "Y" || v === "y"; }

  // ISO timestamp that parses, else fallback.
  function cleanIso(v, fallback) {
    if (typeof v === "string" && v.length <= 40 && /^\d{4}-\d{2}-\d{2}T/.test(v) && !isNaN(Date.parse(v))) return v;
    return fallback;
  }

  function emptyRow() {
    var row = { id: newId(), activity: "", hazard: "", classification: {}, effect: "", existingControls: "",
      likelihoodJustification: "", likelihood: null, severity: null, recommended: {},
      residualLikelihood: null, residualSeverity: null, pic: "", dueDate: "", remarks: "",
      sourceHazardId: "" }; // library hazard the row was added from ("" = blank row); links task certificates
    CLASSES.forEach(function (k) { row.classification[k] = false; });
    HIERARCHY.forEach(function (k) { row.recommended[k] = ""; });
    return row;
  }

  function emptyAssessment(now) {
    var ts = now || new Date().toISOString();
    var header = {};
    HEADER_KEYS.forEach(function (k) { header[k] = ""; });
    header[HEADER_CLIENT] = "";
    HEADER_FLAGS.forEach(function (k) { header[k] = false; });
    return { schemaVersion: SCHEMA_VERSION, id: newId(), createdAt: ts, updatedAt: ts, header: header, rows: [] };
  }

  // Rebuild a row field by field (key order matches emptyRow, so output is stable).
  function normalizeRow(src, usedIds) {
    var r = isPlainObject(src) ? src : {};
    var row = emptyRow();
    row.id = (isValidId(r.id) && !usedIds[r.id]) ? r.id : row.id;
    while (usedIds[row.id]) row.id = newId();
    usedIds[row.id] = true;
    ROW_TEXT.forEach(function (k) { row[k] = cleanText(r[k], LIMITS.cellText); });
    ROW_RATINGS.forEach(function (k) { row[k] = cleanRating(r[k]); });
    var cls = isPlainObject(r.classification) ? r.classification : {};
    CLASSES.forEach(function (k) { row.classification[k] = cleanBool(cls[k]); });
    var rec = isPlainObject(r.recommended) ? r.recommended : {};
    HIERARCHY.forEach(function (k) { row.recommended[k] = cleanText(rec[k], LIMITS.cellText); });
    row.dueDate = cleanDate(r.dueDate);
    row.sourceHazardId = isValidId(r.sourceHazardId) ? r.sourceHazardId : "";
    return row;
  }

  /*
   * Validate and normalise an assessment-like object.
   * Returns { ok: true, assessment } or { ok: false, error: "notObject" | "schemaVersion" | "tooManyRows" }.
   */
  function normalize(src) {
    if (!isPlainObject(src)) return { ok: false, error: "notObject" };
    if (src.schemaVersion !== SCHEMA_VERSION) return { ok: false, error: "schemaVersion" };
    var now = new Date().toISOString();
    var a = emptyAssessment(now);
    if (isValidId(src.id)) a.id = src.id;
    a.createdAt = cleanIso(src.createdAt, now);
    a.updatedAt = cleanIso(src.updatedAt, a.createdAt);
    var h = isPlainObject(src.header) ? src.header : {};
    HEADER_TEXT.forEach(function (k) { a.header[k] = cleanText(h[k], LIMITS.headerText); });
    HEADER_DATES.forEach(function (k) { a.header[k] = cleanDate(h[k]); });
    a.header[HEADER_CLIENT] = cleanClient(h[HEADER_CLIENT]);
    HEADER_FLAGS.forEach(function (k) { a.header[k] = cleanBool(h[k]); });
    var rows = Array.isArray(src.rows) ? src.rows : [];
    if (rows.length > LIMITS.rows) return { ok: false, error: "tooManyRows" };
    var used = Object.create(null);
    a.rows = rows.map(function (r) { return normalizeRow(r, used); });
    return { ok: true, assessment: a };
  }

  /*
   * Parse JSON text from an import. Never evals. Returns the same shape as normalize(),
   * with extra errors "tooLarge" and "parse".
   */
  function parseImport(text) {
    if (typeof text !== "string") return { ok: false, error: "parse" };
    if (text.length > LIMITS.importBytes) return { ok: false, error: "tooLarge" };
    var data;
    try { data = JSON.parse(text.replace(/^\uFEFF/, "")); } catch (e) { return { ok: false, error: "parse" }; }
    return normalize(data);
  }

  // Deep copy through JSON (model holds only plain data).
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function duplicateRow(row) {
    var copy = clone(row);
    copy.id = newId();
    return copy;
  }

  // True when any user-entered value is present in the row.
  function rowHasContent(row) {
    if (!row) return false;
    var anyText = ROW_TEXT.concat(["dueDate"]).some(function (k) { return row[k] && String(row[k]).trim() !== ""; });
    var anyRec = HIERARCHY.some(function (k) { return row.recommended && String(row.recommended[k] || "").trim() !== ""; });
    var anyCls = CLASSES.some(function (k) { return row.classification && row.classification[k]; });
    var anyRating = ROW_RATINGS.some(function (k) { return row[k] !== null && row[k] !== undefined; });
    return anyText || anyRec || anyCls || anyRating;
  }

  /*
   * Persistent store over a Storage-like object ({ getItem, setItem, removeItem }).
   * getStorage is a function so that a storage that throws on access is handled too.
   * Every write returns { ok, error } instead of throwing.
   */
  function createStore(getStorage) {
    function storage() {
      try { return getStorage(); } catch (e) { return null; }
    }

    /*
     * Read the raw stored map without normalising it.
     * { state: "empty" } | { state: "data", data } | { state: "corrupt", raw } | { state: "unavailable" }.
     * A value that does not parse to a plain object counts as corrupt.
     */
    function readRaw() {
      var s = storage();
      if (!s) return { state: "unavailable" };
      var raw;
      try { raw = s.getItem(KEYS.assessments); } catch (e) { return { state: "unavailable" }; }
      if (raw === null || raw === undefined || raw === "") return { state: "empty" };
      var data;
      try { data = JSON.parse(raw); } catch (e) { return { state: "corrupt", raw: raw }; }
      if (!isPlainObject(data)) return { state: "corrupt", raw: raw };
      return { state: "data", data: data };
    }

    // Map id -> normalised assessment, for display (invalid or other-version entries are skipped).
    function loadAll() {
      var map = Object.create(null);
      var r = readRaw();
      if (r.state !== "data") return map;
      Object.keys(r.data).forEach(function (k) {
        var res = normalize(r.data[k]);
        if (res.ok && !map[res.assessment.id]) map[res.assessment.id] = res.assessment;
      });
      return map;
    }

    // An existing backup key that already holds exactly this blob, or null.
    function findBackup(s, raw) {
      try {
        if (typeof s.key !== "function" || typeof s.length !== "number") return null;
        for (var i = 0; i < s.length; i++) {
          var k = s.key(i);
          if (k && k.indexOf(KEYS.corruptPrefix) === 0 && s.getItem(k) === raw) return k;
        }
      } catch (e) { /* ignore */ }
      return null;
    }

    // Copy an unreadable blob to a backup key, once per distinct blob. Returns the key or null.
    var backedUp = { raw: null, key: null };
    function backupCorrupt(raw) {
      if (backedUp.raw === raw) return backedUp.key;
      var s = storage();
      if (!s) return null;
      var key = findBackup(s, raw);
      if (!key) {
        key = KEYS.corruptPrefix + new Date().toISOString().replace(/[:.]/g, "-");
        try { s.setItem(key, raw); } catch (e) { return null; }
      }
      backedUp = { raw: raw, key: key };
      return key;
    }

    /*
     * Change one entry of the stored map in place; every other entry (even one that does not
     * normalise, e.g. a newer schemaVersion) is written back untouched. An unreadable blob is
     * never overwritten: it is backed up and the write is refused.
     */
    function update(fn) {
      var r = readRaw();
      if (r.state === "unavailable") return { ok: false, error: "unavailable" };
      if (r.state === "corrupt") return { ok: false, error: "corrupt", backupKey: backupCorrupt(r.raw) };
      var data = r.state === "data" ? r.data : {};
      fn(data);
      try {
        storage().setItem(KEYS.assessments, JSON.stringify(data));
        return { ok: true };
      } catch (e) {
        return { ok: false, error: (e && e.name) || "error" };
      }
    }

    function save(assessment) {
      return update(function (data) { data[assessment.id] = assessment; });
    }

    function remove(id) {
      return update(function (data) { delete data[id]; });
    }

    // True when any raw entry (valid or not) is stored under this key.
    function hasKey(id) {
      var r = readRaw();
      return r.state === "data" && hasOwn(r.data, id);
    }

    // "corrupt" when the stored blob cannot be read (and would not be overwritten), else "ok".
    function health() { return readRaw().state === "corrupt" ? "corrupt" : "ok"; }

    function get(id) {
      var map = loadAll();
      return map[id] || null;
    }

    function has(id) { return !!loadAll()[id]; }

    // Assessments sorted by updatedAt, newest first.
    function list() {
      var map = loadAll();
      return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) {
        return a.updatedAt < b.updatedAt ? 1 : (a.updatedAt > b.updatedAt ? -1 : 0);
      });
    }

    function getCurrentId() {
      var s = storage();
      if (!s) return null;
      try {
        var v = s.getItem(KEYS.currentId);
        return isValidId(v) ? v : null;
      } catch (e) { return null; }
    }

    function setCurrentId(id) {
      var s = storage();
      if (!s) return { ok: false, error: "unavailable" };
      try { s.setItem(KEYS.currentId, id); return { ok: true }; } catch (e) { return { ok: false, error: (e && e.name) || "error" }; }
    }

    return { loadAll: loadAll, save: save, remove: remove, get: get, has: has, hasKey: hasKey, health: health, list: list,
      getCurrentId: getCurrentId, setCurrentId: setCurrentId };
  }

  // Debounce with flush() (run now if pending) and pending() helpers.
  function debounce(fn, wait) {
    var timer = null;
    function run() { timer = null; fn(); }
    function trigger() {
      if (timer) clearTimeout(timer);
      timer = setTimeout(run, wait);
    }
    // flush() runs fn now when a call is pending and returns its result (undefined otherwise).
    trigger.flush = function () { if (timer) { clearTimeout(timer); timer = null; return fn(); } return undefined; };
    trigger.cancel = function () { if (timer) { clearTimeout(timer); timer = null; } };
    trigger.pending = function () { return timer !== null; };
    return trigger;
  }

  return {
    SCHEMA_VERSION: SCHEMA_VERSION,
    KEYS: KEYS,
    LIMITS: LIMITS,
    HEADER_KEYS: HEADER_KEYS,
    HEADER_DATES: HEADER_DATES,
    HEADER_CLIENT: HEADER_CLIENT,
    HEADER_FLAGS: HEADER_FLAGS,
    CLASSES: CLASSES,
    HIERARCHY: HIERARCHY,
    ROW_TEXT: ROW_TEXT,
    ROW_RATINGS: ROW_RATINGS,
    newId: newId,
    isValidId: isValidId,
    cleanDate: cleanDate,
    cleanText: cleanText,
    cleanRating: cleanRating,
    cleanClient: cleanClient,
    emptyRow: emptyRow,
    emptyAssessment: emptyAssessment,
    normalize: normalize,
    parseImport: parseImport,
    clone: clone,
    duplicateRow: duplicateRow,
    rowHasContent: rowHasContent,
    createStore: createStore,
    debounce: debounce
  };
}());

if (typeof module !== "undefined" && module.exports) { module.exports = HirarcStorage; }
