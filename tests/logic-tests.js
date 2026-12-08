/*
 * Pure-logic test suite shared by tests/run-tests.js (Node) and tests/test.html (browser).
 * run(deps) returns { passed, failed, results: [{ name, ok, error }] }.
 * deps: { matrix, hazards, i18n, risk, storage, exporter }
 */
var HirarcLogicTests = (function () {
  "use strict";

  function deepEqual(a, b) {
    if (a === b) return true;
    if (typeof a !== typeof b || a === null || b === null || typeof a !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!Object.prototype.hasOwnProperty.call(b, ka[i]) || !deepEqual(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }

  function run(deps) {
    var M = deps.matrix, H = deps.hazards, I = deps.i18n, R = deps.risk, S = deps.storage, X = deps.exporter;
    var results = [];

    function test(name, fn) {
      try { fn(); results.push({ name: name, ok: true }); }
      catch (e) { results.push({ name: name, ok: false, error: (e && e.message) || String(e) }); }
    }
    function ok(cond, msg) { if (!cond) throw new Error(msg || "assertion failed"); }
    function eq(actual, expected, msg) {
      if (!deepEqual(actual, expected)) {
        throw new Error((msg ? msg + ": " : "") + "expected " + JSON.stringify(expected) + ", got " + JSON.stringify(actual));
      }
    }

    // ---------- risk ----------
    var EXPECTED = {
      5: ["5M", "10M", "15H", "20H", "25H"],
      4: ["4L", "8M", "12M", "16H", "20H"],
      3: ["3L", "6M", "9M", "12M", "15H"],
      2: ["2L", "4L", "6M", "8M", "10M"],
      1: ["1L", "2L", "3L", "4L", "5M"]
    };
    var LV = { L: "low", M: "medium", H: "high" };

    test("risk: all 25 cells match the DOSH matrix", function () {
      for (var l = 1; l <= 5; l++) {
        for (var s = 1; s <= 5; s++) {
          var exp = EXPECTED[l][s - 1];
          var sc = R.score(l, s);
          eq(sc, parseInt(exp, 10), "score L" + l + " S" + s);
          eq(R.level(sc), LV[exp.slice(-1)], "level L" + l + " S" + s);
        }
      }
    });

    test("risk: invalid inputs give null score and null level", function () {
      var bad = [null, undefined, 0, 6, -1, 2.5, "3", NaN, Infinity, {}, [], true];
      bad.forEach(function (b) {
        eq(R.score(b, 3), null, "score(" + String(b) + ",3)");
        eq(R.score(3, b), null, "score(3," + String(b) + ")");
      });
      eq(R.level(null), null);
      eq(R.level(0), null);
      eq(R.level(NaN), null);
      eq(R.assess(null, 2), { score: null, level: null });
    });

    test("risk: every score 1-25 is classified (no gaps)", function () {
      for (var n = 1; n <= 25; n++) ok(["low", "medium", "high"].indexOf(R.level(n)) !== -1, "score " + n);
    });

    // ---------- matrix data ----------
    test("matrix: 5 likelihood, 5 severity, 3 levels covering 1-25", function () {
      eq(M.likelihood.map(function (x) { return x.value; }), [5, 4, 3, 2, 1]);
      eq(M.severity.map(function (x) { return x.value; }), [5, 4, 3, 2, 1]);
      eq(M.levels.map(function (x) { return x.key; }), ["low", "medium", "high"]);
      // every achievable score falls in exactly one band and matches the threshold function
      for (var l = 1; l <= 5; l++) {
        for (var s = 1; s <= 5; s++) {
          var sc = l * s;
          var bands = M.levels.filter(function (b) { return sc >= b.min && sc <= b.max; });
          eq(bands.length, 1, "bands for " + sc);
          eq(bands[0].key, R.level(sc), "band key for " + sc);
        }
      }
      eq(M.levels[0].min, 1);
      eq(M.levels[2].max, 25);
      [].concat(M.likelihood, M.severity).forEach(function (x) {
        ok(x.label.en && x.label.ms && x.description.en && x.description.ms, "descriptor text " + x.value);
      });
      M.levels.forEach(function (x) { ok(x.label.en && x.label.ms && x.action.en && x.action.ms, "level " + x.key); });
      eq(M.hierarchy.map(function (x) { return x.key; }), S.HIERARCHY);
      ok(M.source.en && M.source.ms, "source");
    });

    // ---------- hazards data ----------
    test("hazards: every entry has en+ms for all fields and a valid classification", function () {
      ok(Array.isArray(H) && H.length > 0, "hazards array");
      var ids = {};
      function both(o, where) {
        ok(o && typeof o.en === "string" && typeof o.ms === "string", where + " must have en+ms strings");
      }
      function bothFilled(o, where) {
        both(o, where);
        ok(o.en.trim() !== "" && o.ms.trim() !== "", where + " must not be empty");
      }
      H.forEach(function (h, i) {
        var w = "hazard[" + i + "] " + h.id;
        ok(typeof h.id === "string" && h.id && !ids[h.id], w + " id unique");
        ids[h.id] = true;
        ["category", "activity", "hazard", "effect", "existingControls"].forEach(function (f) { bothFilled(h[f], w + "." + f); });
        both(h.legalRef, w + ".legalRef");
        ok((h.legalRef.en === "") === (h.legalRef.ms === ""), w + ".legalRef en/ms both set or both empty");
        ok(h.recommended && typeof h.recommended === "object", w + ".recommended");
        S.HIERARCHY.forEach(function (k) {
          both(h.recommended[k], w + ".recommended." + k);
          ok((h.recommended[k].en === "") === (h.recommended[k].ms === ""), w + ".recommended." + k + " en/ms both set or both empty");
        });
        ok(Array.isArray(h.classification) && h.classification.length > 0, w + ".classification non-empty array");
        h.classification.forEach(function (c) { ok(S.CLASSES.indexOf(c) !== -1, w + " bad classification " + c); });
        ok(!("likelihood" in h) && !("severity" in h) && !("likelihoodJustification" in h), w + " must not prefill L/S");
      });
    });

    // ---------- i18n ----------
    test("i18n: en and ms key sets are identical and non-empty", function () {
      var en = Object.keys(I.dict.en).sort(), ms = Object.keys(I.dict.ms).sort();
      eq(ms, en);
      en.forEach(function (k) {
        ok(typeof I.dict.en[k] === "string" && I.dict.en[k] !== "", "en " + k);
        ok(typeof I.dict.ms[k] === "string" && I.dict.ms[k] !== "", "ms " + k);
      });
    });

    test("i18n: level words come from the matrix data", function () {
      M.levels.forEach(function (lv) {
        eq(I.t("level." + lv.key, null, "en"), lv.label.en);
        eq(I.t("level." + lv.key, null, "ms"), lv.label.ms);
      });
    });

    test("i18n: BM reference-form labels", function () {
      var expect = {
        "col.activity": "Aktiviti Kerja", "col.effect": "Peristiwa dan Akibat",
        "col.existingControls": "Kawalan Risiko Sedia Ada (Jika Ada)",
        "col.likelihoodJustification": "Justifikasi Kemungkinan", "col.likelihood": "Kemungkinan (L)",
        "col.severity": "Keterukan (S)", "col.risk": "RMN", "col.recommended": "Kawalan Risiko Tambahan",
        "group.reassessment": "PENILAIAN SEMULA RISIKO", "col.picDue": "Orang yang ditugaskan (Tarikh akhir)",
        "col.remarks": "Catatan", "header.preparedBy": "Disediakan Oleh", "header.approvedBy": "Diluluskan Oleh",
        "header.signature": "Tandatangan", "header.name": "Nama", "header.position": "Jawatan",
        "header.approvedDate": "Tarikh", "header.refNo": "No Rujukan", "header.department": "Jabatan/Bahagian",
        "header.location": "Lokasi"
      };
      Object.keys(expect).forEach(function (k) { eq(I.t(k, null, "ms"), expect[k], k); });
    });

    test("i18n: placeholders, fallback and language detection", function () {
      eq(I.t("toast.rowLimit", { n: 500 }, "en"), "Row limit reached (500 rows).");
      eq(I.t("no.such.key", null, "ms"), "no.such.key");
      eq(I.detect(null, "ms-MY"), "ms");
      eq(I.detect(null, "ms"), "ms");
      eq(I.detect(null, "en-GB"), "en");
      eq(I.detect(null, undefined), "en");
      eq(I.detect("en", "ms-MY"), "en");
      eq(I.detect("xx", "en-US"), "en");
      eq(I.pick({ en: "a", ms: "b" }, "ms"), "b");
    });

    // ---------- storage / validation ----------
    function sample() {
      var a = S.emptyAssessment("2026-01-02T03:04:05.000Z");
      a.header.title = "Kerja bumbung – tukar kepingan";
      a.header.company = "Syarikat \"ABC\" Sdn Bhd";
      a.header.assessmentDate = "2026-01-31";
      a.header.refNo = "HIRARC/001";
      var r = S.emptyRow();
      r.activity = "Line 1\nLine 2";
      r.hazard = "=HYPERLINK(\"x\")";
      r.classification.physical = true;
      r.classification.ergonomic = true;
      r.likelihood = 4; r.severity = 4;
      r.residualLikelihood = 2; r.residualSeverity = 3;
      r.recommended.elimination = "Buang";
      r.recommended.ppe = "Abah-abah keledar penuh";
      r.pic = "Penyelia tapak";
      r.dueDate = "2026-02-28";
      r.remarks = "+60 Akta 514";
      a.rows.push(r);
      a.rows.push(S.emptyRow());
      return a;
    }

    test("validate: rejects non-objects and bad schemaVersion", function () {
      [null, 1, "x", [], true].forEach(function (v) { eq(S.normalize(v).ok, false, JSON.stringify(v)); });
      eq(S.normalize({ schemaVersion: 2, rows: [] }).error, "schemaVersion");
      eq(S.normalize({ schemaVersion: "1", rows: [] }).error, "schemaVersion");
      eq(S.normalize({ rows: [] }).error, "schemaVersion");
      eq(S.parseImport("{not json").error, "parse");
      eq(S.parseImport("[]").error, "notObject");
      eq(S.parseImport("null").error, "notObject");
    });

    test("validate: rejects huge input and too many rows", function () {
      var huge = new Array(S.LIMITS.importBytes + 10).join("x");
      eq(S.parseImport(huge).error, "tooLarge");
      var rows = [];
      for (var i = 0; i < S.LIMITS.rows + 1; i++) rows.push({});
      eq(S.normalize({ schemaVersion: 1, rows: rows }).error, "tooManyRows");
    });

    test("validate: coerces ratings, booleans, strings, dates; drops unknown fields", function () {
      var res = S.normalize({
        schemaVersion: 1, id: "bad id!", evil: "<script>", __proto__: { polluted: true },
        header: { title: 12, company: { x: 1 }, assessmentDate: "2026-02-30", reviewDate: "31/01/2026", approvedDate: "2024-02-29", extra: "x" },
        rows: [
          { likelihood: "4", severity: 9, residualLikelihood: 2.5, residualSeverity: "abc",
            classification: { physical: "yes", chemical: true, biological: 1, ergonomic: "true", bogus: true },
            recommended: { elimination: null, ppe: "Gloves", bogus: "x" },
            activity: "a\r\nb", hazard: new Array(S.LIMITS.cellText + 50).join("h"), dueDate: "2026-13-01",
            onclick: "alert(1)" },
          "not a row"
        ]
      });
      ok(res.ok, "should normalise");
      var a = res.assessment;
      ok(S.isValidId(a.id) && a.id !== "bad id!", "new id");
      ok(!("evil" in a) && !({}).polluted, "unknown fields dropped");
      eq(a.header.title, "12");
      eq(a.header.company, "");
      eq(a.header.assessmentDate, "");
      eq(a.header.reviewDate, "");
      eq(a.header.approvedDate, "2024-02-29");
      ok(!("extra" in a.header), "header extra dropped");
      var r = a.rows[0];
      eq([r.likelihood, r.severity, r.residualLikelihood, r.residualSeverity], [4, null, null, null]);
      eq(r.classification, { physical: false, chemical: true, biological: true, ergonomic: true, psychosocial: false });
      eq(r.recommended, { elimination: "", substitution: "", engineering: "", administrative: "", ppe: "Gloves" });
      eq(r.activity, "a\nb");
      eq(r.hazard.length, S.LIMITS.cellText);
      eq(r.dueDate, "");
      ok(!("onclick" in r), "row extra dropped");
      eq(a.rows.length, 2);
      eq(a.rows[1].activity, "");
      ok(a.rows[0].id !== a.rows[1].id, "row ids unique");
    });

    test("validate: duplicate row ids are re-issued", function () {
      var a = sample();
      a.rows[1].id = a.rows[0].id;
      var out = S.normalize(a).assessment;
      eq(out.rows[0].id, a.rows[0].id);
      ok(out.rows[1].id !== out.rows[0].id, "second id replaced");
    });

    test("validate: normalize is idempotent", function () {
      var once = S.normalize(sample()).assessment;
      eq(S.normalize(once).assessment, once);
    });

    test("storage: store save/list/remove with fake storage, errors do not throw", function () {
      var mem = {};
      var fake = {
        getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; },
        setItem: function (k, v) { mem[k] = String(v); },
        removeItem: function (k) { delete mem[k]; }
      };
      var store = S.createStore(function () { return fake; });
      var a = sample(); a.updatedAt = "2026-01-01T00:00:00.000Z";
      var b = sample(); b.updatedAt = "2026-03-01T00:00:00.000Z";
      ok(store.save(a).ok && store.save(b).ok, "saved");
      eq(store.list().map(function (x) { return x.id; }), [b.id, a.id], "sorted newest first");
      ok(store.has(a.id), "has a");
      eq(store.get(a.id), S.normalize(a).assessment);
      store.remove(a.id);
      ok(!store.has(a.id), "removed a");
      store.setCurrentId(b.id);
      eq(store.getCurrentId(), b.id);

      var full = S.createStore(function () {
        return { getItem: fake.getItem, setItem: function () { var e = new Error("full"); e.name = "QuotaExceededError"; throw e; } };
      });
      eq(full.save(a), { ok: false, error: "QuotaExceededError" });
      var denied = S.createStore(function () { throw new Error("SecurityError"); });
      eq(denied.save(a).ok, false);
      eq(denied.list(), []);
      eq(denied.getCurrentId(), null);

      mem[S.KEYS.assessments] = "{corrupt";
      eq(store.list(), [], "corrupt storage gives empty list");
    });

    // In-memory Storage with key()/length, like window.localStorage.
    function memStorage() {
      var mem = Object.create(null);
      return {
        mem: mem,
        get length() { return Object.keys(mem).length; },
        key: function (i) { return Object.keys(mem)[i] || null; },
        getItem: function (k) { return k in mem ? mem[k] : null; },
        setItem: function (k, v) { mem[k] = String(v); },
        removeItem: function (k) { delete mem[k]; }
      };
    }

    test("storage: save/remove change only the target entry; other raw entries pass through untouched", function () {
      var fake = memStorage();
      var newer = { schemaVersion: 2, id: "from-a-newer-version", futureField: { x: [1, 2] } };
      var junk = "not an assessment";
      fake.setItem(S.KEYS.assessments, JSON.stringify({ "from-a-newer-version": newer, junk: junk }));
      var store = S.createStore(function () { return fake; });
      eq(store.list(), [], "invalid entries are not listed");
      var a = sample();
      ok(store.save(a).ok, "save ok");
      var raw = JSON.parse(fake.getItem(S.KEYS.assessments));
      eq(raw["from-a-newer-version"], newer, "schemaVersion 2 entry kept byte-for-byte");
      eq(raw.junk, junk, "junk entry kept");
      eq(S.normalize(raw[a.id]).assessment, S.normalize(a).assessment, "target written");
      ok(store.hasKey("from-a-newer-version") && !store.has("from-a-newer-version"), "hasKey sees raw entries");
      ok(store.remove(a.id).ok, "remove ok");
      raw = JSON.parse(fake.getItem(S.KEYS.assessments));
      eq(Object.keys(raw).sort(), ["from-a-newer-version", "junk"], "only the target was removed");
      eq(raw["from-a-newer-version"], newer, "still untouched after remove");
    });

    test("storage: unreadable stored JSON is backed up once, never overwritten, write refused", function () {
      var fake = memStorage();
      var blob = "{\"half-written\": {\"schemaVersion\": 1,";
      fake.setItem(S.KEYS.assessments, blob);
      var store = S.createStore(function () { return fake; });
      eq(store.health(), "corrupt");
      var res = store.save(sample());
      eq(res.ok, false, "save refused");
      eq(res.error, "corrupt");
      ok(typeof res.backupKey === "string" && res.backupKey.indexOf("hirarc.assessments.v1.corrupt-") === 0, "backup key " + res.backupKey);
      eq(fake.getItem(res.backupKey), blob, "backup holds the raw blob");
      eq(fake.getItem(S.KEYS.assessments), blob, "original not overwritten");
      var again = store.remove("anything");
      eq(again.ok, false, "remove refused");
      eq(again.backupKey, res.backupKey, "same backup reused");
      // A fresh store (page reload) finds the existing backup instead of copying again.
      var store2 = S.createStore(function () { return fake; });
      eq(store2.save(sample()).backupKey, res.backupKey, "no second copy after reload");
      var backups = Object.keys(fake.mem).filter(function (k) { return k.indexOf("hirarc.assessments.v1.corrupt-") === 0; });
      eq(backups.length, 1, "exactly one backup");
      eq(fake.getItem(S.KEYS.assessments), blob, "still not overwritten");
      // A stored value that parses but is not an object map is treated the same way.
      fake.setItem(S.KEYS.assessments, "[1,2]");
      eq(store.save(sample()).error, "corrupt", "array blob refused");
      eq(fake.getItem(S.KEYS.assessments), "[1,2]");
    });

    test("validate: __proto__ in imported JSON text does not pollute prototypes", function () {
      var a = sample();
      var json = JSON.stringify(a);
      var text = "{\"schemaVersion\":1,\"__proto__\":{\"polluted\":true}," + json.slice(1).replace(/^"schemaVersion":1,/, "");
      ok(text.indexOf("\"__proto__\":{\"polluted\":true}") !== -1, "payload has own __proto__ key");
      var res = S.parseImport(text);
      ok(res.ok, "imports: " + res.error);
      ok(!({}).polluted, "Object.prototype not polluted");
      ok(!Object.prototype.hasOwnProperty.call(res.assessment, "polluted"), "no own polluted");
      ok(!res.assessment.polluted, "no inherited polluted");
      ok(!Object.prototype.hasOwnProperty.call(res.assessment, "__proto__"), "no own __proto__");
      eq(res.assessment.rows.length, a.rows.length);
    });

    test("storage: rowHasContent and duplicateRow", function () {
      var r = S.emptyRow();
      eq(S.rowHasContent(r), false);
      r.classification.chemical = true;
      eq(S.rowHasContent(r), true);
      var r2 = S.emptyRow(); r2.severity = 2;
      eq(S.rowHasContent(r2), true);
      var d = S.duplicateRow(sample().rows[0]);
      ok(d.id !== sample().rows[0].id, "dup new id");
    });

    // ---------- export ----------
    test("export: dates DD/MM/YYYY, slug and file names", function () {
      eq(X.formatDate("2026-01-31"), "31/01/2026");
      eq(X.formatDate(""), "");
      eq(X.formatDate("2026-02-30"), "");
      eq(X.formatDate("31/01/2026"), "");
      eq(X.slug("  HIRARC/MNT 001 – Été! "), "hirarc-mnt-001-ete");
      eq(X.slug("../../etc/passwd"), "etc-passwd");
      eq(X.slug("مرحبا"), "");
      var d = new Date(2026, 0, 5, 7, 30); // local time
      eq(X.fileName({ header: { refNo: "HIRARC/001", title: "x" } }, "csv", d), "hirarc-hirarc-001-2026-01-05.csv");
      eq(X.fileName({ header: { refNo: "", title: "Roof works" } }, "json", d), "hirarc-roof-works-2026-01-05.json");
      eq(X.fileName({ header: {} }, "csv", d), "hirarc-assessment-2026-01-05.csv");
    });

    test("export: csvCell quoting and formula-injection neutralising", function () {
      eq(X.csvCell("plain"), "\"plain\"");
      eq(X.csvCell(""), "\"\"");
      eq(X.csvCell(null), "\"\"");
      eq(X.csvCell("say \"hi\""), "\"say \"\"hi\"\"\"");
      eq(X.csvCell("a\nb"), "\"a\nb\"");
      eq(X.csvCell("=1+2"), "\"'=1+2\"");
      eq(X.csvCell("+60123"), "\"'+60123\"");
      eq(X.csvCell("-5"), "\"'-5\"");
      eq(X.csvCell("@SUM(A1)"), "\"'@SUM(A1)\"");
      eq(X.csvCell("\t=x"), "\"'\t=x\"");
      eq(X.csvCell("\r=x"), "\"'\r=x\"");
      eq(X.csvCell("a=b"), "\"a=b\"");
      eq(X.csvCell(15), "\"15\"");
    });

    test("export: CSV document structure (BOM, CRLF, header block, BM text)", function () {
      var a = sample();
      var csv = X.buildCsv(a, "ms");
      eq(csv.charAt(0), "\uFEFF", "BOM");
      ok(/\r\n$/.test(csv), "ends with CRLF");
      var outside = csv.replace(/"(?:[^"]|"")*"/g, "");
      ok(!/(^|[^\r])\n/.test(outside), "record separators are CRLF");
      var body = csv.slice(1);
      ok(body.indexOf("\"Tajuk aktiviti / kerja\",\"Kerja bumbung – tukar kepingan\"\r\n") === 0, "title line first");
      ok(body.indexOf("\"Syarikat & Tajuk Projek\",\"Syarikat \"\"ABC\"\" Sdn Bhd\"") !== -1, "escaped quotes");
      ok(body.indexOf("\"Tarikh Pentaksiran\",\"31/01/2026\"") !== -1, "header date DD/MM/YYYY");
      ok(body.indexOf("\r\n\r\n\"No.\",\"Aktiviti Kerja\",\"Hazard\",\"Fizikal\"") !== -1, "blank line then BM table header");
      ok(body.indexOf("\"Line 1\nLine 2\"") !== -1, "newline kept inside quoted cell");
      ok(body.indexOf("\"'=HYPERLINK(\"\"x\"\")\"") !== -1, "formula neutralised");
      ok(body.indexOf("\"'+60 Akta 514\"") !== -1, "plus neutralised");
      ok(body.indexOf("\"4\",\"4\",\"16\",\"Tinggi\"") !== -1, "risk 16 Tinggi");
      ok(body.indexOf("\"2\",\"3\",\"6\",\"Sederhana\"") !== -1, "residual 6 Sederhana");
      ok(body.indexOf("\"Penghapusan: Buang\nPPE: Abah-abah keledar penuh\"") !== -1, "combined controls skip empty");
      ok(body.indexOf("\"Penyelia tapak\",\"28/02/2026\"") !== -1, "pic and due date");
      ok(body.indexOf("\"Y\",\"\",\"\",\"Y\",\"\"") !== -1, "classification Y columns");
      // one header row with 23 columns; blank row (empty risk) renders empty level cells
      var cols = X.columnHeaders("en");
      eq(cols.length, 23);
      ok(body.indexOf("\"2\",\"\",\"\",\"\",\"\",\"\",\"\",\"\"") !== -1, "blank second row");
      var en = X.buildCsv(a, "en");
      ok(en.indexOf("\"Elimination: Buang\nPPE: Abah-abah keledar penuh\"") !== -1, "EN prefixes");
      ok(en.indexOf("\"16\",\"High\"") !== -1, "EN level");
    });

    test("export: JSON export -> import round-trip is deep-equal", function () {
      var a = S.normalize(sample()).assessment;
      var json = X.buildJson(a);
      ok(json.indexOf("\n  \"schemaVersion\": 1,") !== -1, "pretty printed with schemaVersion");
      var back = S.parseImport(json);
      ok(back.ok, "parsed");
      eq(back.assessment, a);
      var withBom = S.parseImport("\uFEFF" + json);
      eq(withBom.assessment, a, "BOM tolerated");
    });

    // ---------- xlsx ----------
    if (deps.xlsx) {
      var XL = deps.xlsx;
      test("xlsx: crc32, column names and XML escaping", function () {
        eq(XL.crc32(new TextEncoder().encode("123456789")), 0xCBF43926);
        eq(XL.colName(0), "A"); eq(XL.colName(22), "W"); eq(XL.colName(26), "AA");
        eq(XL.esc("a<b & \"c\">"), "a&lt;b &amp; &quot;c&quot;&gt;");
        eq(XL.esc("x\u0001y\r\nz"), "x" + "y\nz");
      });

      test("xlsx: ZIP holds every part and the sheet carries data, colours and layout", function () {
        var a = sample();
        var bytes = XL.buildXlsx(a, "ms");
        ok(bytes instanceof Uint8Array && bytes[0] === 0x50 && bytes[1] === 0x4B, "starts with PK");
        var text = new TextDecoder().decode(bytes);
        ["[Content_Types].xml", "_rels/.rels", "xl/workbook.xml", "xl/_rels/workbook.xml.rels", "xl/styles.xml", "xl/worksheets/sheet1.xml"]
          .forEach(function (n) { ok(text.indexOf(n) !== -1, "part " + n); });
        var xml = XL.buildSheetXml(a, "ms");
        ok(xml.indexOf("Penyelia tapak") !== -1, "row text");
        ok(xml.indexOf('state="frozen"') !== -1, "frozen header");
        ok(xml.indexOf('orientation="landscape"') !== -1, "landscape");
        ok(/s="11" t="inlineStr"><is><t xml:space="preserve">Tinggi</.test(xml), "high level uses the red style");
        ok(xml.indexOf("<mergeCells") !== -1, "merged header block");
        var refs = xml.match(/<mergeCell ref="[^"]+"/g) || [];
        var uniq = {};
        refs.forEach(function (r) { ok(!uniq[r], "duplicate merge " + r); uniq[r] = true; });
        var empty = XL.buildSheetXml({ header: {}, rows: [] }, "en");
        ok(empty.indexOf("<sheetData>") !== -1, "empty assessment still builds");
      });
    }

    var passed = results.filter(function (r) { return r.ok; }).length;
    return { passed: passed, failed: results.length - passed, results: results };
  }

  return { run: run, deepEqual: deepEqual };
}());

if (typeof module !== "undefined" && module.exports) { module.exports = HirarcLogicTests; }
