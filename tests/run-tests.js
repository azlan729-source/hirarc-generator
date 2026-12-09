#!/usr/bin/env node
/*
 * Node test runner (no dependencies): node tests/run-tests.js
 * Runs the shared pure-logic suite plus checks that need the file system
 * (i18n keys used in index.html exist in both languages).
 */
"use strict";

var fs = require("fs");
var path = require("path");

var root = path.join(__dirname, "..");
function load(rel) { return require(path.join(root, rel)); }

var deps = {
  matrix: load("js/data/matrix.js"),
  hazards: load("js/data/hazards.js"),
  requirements: load("js/data/requirements.js"),
  i18n: load("js/i18n.js"),
  risk: load("js/risk.js"),
  storage: load("js/storage.js"),
  exporter: load("js/export.js"),
  xlsx: load("js/xlsx.js")
};

var suite = require("./logic-tests.js");
var report = suite.run(deps);

// File-system checks: every i18n key referenced in index.html exists in en AND ms.
function extra(name, fn) {
  try { fn(); report.results.push({ name: name, ok: true }); report.passed++; }
  catch (e) { report.results.push({ name: name, ok: false, error: e.message }); report.failed++; }
}

extra("cache: every local css/js link in index.html carries the same ?v= version", function () {
  var html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  var refs = html.match(/(?:src|href)="(?:js|css)\/[^"]+"/g) || [];
  if (refs.length < 9) throw new Error("only " + refs.length + " css/js references found");
  var versions = {};
  refs.forEach(function (r) {
    var m = /\?v=([\w.-]+)"$/.exec(r);
    if (!m) throw new Error("no ?v= on " + r + " (bump the version on every release so browsers don't mix old and new files)");
    versions[m[1]] = true;
  });
  if (Object.keys(versions).length !== 1) throw new Error("mixed versions: " + Object.keys(versions).join(", "));
});

extra("i18n: every data-i18n* key in index.html exists in en and ms", function () {
  var html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  var re = /data-i18n(?:-placeholder|-title|-aria)?="([^"]+)"/g;
  var keys = {}, m;
  while ((m = re.exec(html))) keys[m[1]] = true;
  var list = Object.keys(keys);
  if (list.length < 100) throw new Error("only " + list.length + " keys found in index.html");
  var missing = [];
  list.forEach(function (k) {
    if (!Object.prototype.hasOwnProperty.call(deps.i18n.dict.en, k)) missing.push("en:" + k);
    if (!Object.prototype.hasOwnProperty.call(deps.i18n.dict.ms, k)) missing.push("ms:" + k);
  });
  if (missing.length) throw new Error("missing keys: " + missing.join(", "));
});

// Any string literal that looks like an i18n key ("<known prefix>.<name>") in app.js / export.js,
// including keys passed through variables (IMPORT_ERRORS, ternaries), must exist in en AND ms.
extra("i18n: every key literal used in js/app.js and js/export.js exists in en and ms", function () {
  var en = deps.i18n.dict.en, ms = deps.i18n.dict.ms;
  var prefixes = {};
  Object.keys(en).forEach(function (k) { prefixes[k.split(".")[0]] = true; });
  var missing = [], seen = 0;
  ["app.js", "export.js"].forEach(function (f) {
    var src = fs.readFileSync(path.join(root, "js", f), "utf8");
    var re = /"([a-zA-Z]+)\.([a-zA-Z][a-zA-Z.]*)"/g, m;
    while ((m = re.exec(src))) {
      if (!prefixes[m[1]]) continue;
      var key = m[1] + "." + m[2];
      seen++;
      if (!Object.prototype.hasOwnProperty.call(en, key)) missing.push(f + " en:" + key);
      if (!Object.prototype.hasOwnProperty.call(ms, key)) missing.push(f + " ms:" + key);
    }
  });
  if (seen < 40) throw new Error("only " + seen + " key literals found");
  if (missing.length) throw new Error("missing keys: " + missing.join(", "));
});

// No unsafe DOM/eval APIs or external URLs anywhere the browser loads.
extra("repo: no innerHTML / eval / external URLs in js, js/data and index.html", function () {
  var files = ["i18n.js", "risk.js", "storage.js", "export.js", "app.js"].map(function (f) { return path.join("js", f); });
  fs.readdirSync(path.join(root, "js", "data")).forEach(function (f) {
    if (/\.js$/.test(f)) files.push(path.join("js", "data", f));
  });
  files.push("index.html");
  if (files.length < 8) throw new Error("expected js/data/*.js files");
  files.forEach(function (f) {
    var src = fs.readFileSync(path.join(root, f), "utf8");
    if (/\.innerHTML|outerHTML|insertAdjacentHTML|\beval\(|new Function\(|document\.write/.test(src)) throw new Error(f + " uses an unsafe DOM/eval API");
    var urls = src.match(/(?:https?:)?\/\/[A-Za-z0-9.-]+\.[A-Za-z]{2,}[^\s"'<>)]*/g) || [];
    var bad = urls.filter(function (u) { return u !== "http://www.w3.org/2000/svg"; });
    if (/\.js$/.test(f)) bad = bad.filter(function (u) { return /^https?:/.test(u); }); // "//" comments are not URLs
    if (bad.length) throw new Error(f + " contains an external URL: " + bad[0]);
  });
});

// The requirements data should carry its basis as a short pointer, not links or source-file fields.
extra("repo: requirements data has no links or source fields", function () {
  var src = fs.readFileSync(path.join(root, "js/data/requirements.js"), "utf8");
  if (/https?:\/\//i.test(src)) throw new Error("requirements.js contains a URL");
  if (/\b(source|sources|inFiles|files)\s*:/.test(src)) throw new Error("requirements.js has a source / files field");
});

report.results.forEach(function (r) {
  console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.ok ? "" : "\n     " + r.error));
});
console.log("\n" + report.passed + " passed, " + report.failed + " failed");
process.exitCode = report.failed ? 1 : 0;
