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
  i18n: load("js/i18n.js"),
  risk: load("js/risk.js"),
  storage: load("js/storage.js"),
  exporter: load("js/export.js")
};

var suite = require("./logic-tests.js");
var report = suite.run(deps);

// File-system checks: every i18n key referenced in index.html exists in en AND ms.
function extra(name, fn) {
  try { fn(); report.results.push({ name: name, ok: true }); report.passed++; }
  catch (e) { report.results.push({ name: name, ok: false, error: e.message }); report.failed++; }
}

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

extra("i18n: every t(\"...\") key used in js/app.js exists", function () {
  var src = fs.readFileSync(path.join(root, "js", "app.js"), "utf8");
  var re = /\bt\("([a-zA-Z]+\.[a-zA-Z.]+)"/g;
  var missing = [], m;
  while ((m = re.exec(src))) {
    if (!Object.prototype.hasOwnProperty.call(deps.i18n.dict.en, m[1])) missing.push(m[1]);
  }
  if (missing.length) throw new Error("missing keys: " + missing.join(", "));
});

extra("repo: no innerHTML / eval / external URLs in js", function () {
  ["i18n.js", "risk.js", "storage.js", "export.js", "app.js"].forEach(function (f) {
    var src = fs.readFileSync(path.join(root, "js", f), "utf8");
    if (/\.innerHTML|outerHTML|insertAdjacentHTML|\beval\(|new Function\(|document\.write/.test(src)) throw new Error(f + " uses an unsafe DOM/eval API");
    if (/https?:\/\//.test(src)) throw new Error(f + " contains an external URL");
  });
});

report.results.forEach(function (r) {
  console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.ok ? "" : "\n     " + r.error));
});
console.log("\n" + report.passed + " passed, " + report.failed + " failed");
process.exitCode = report.failed ? 1 : 0;
