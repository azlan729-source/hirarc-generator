/*
 * Risk scoring (DOSH HIRARC 2008, Table C/D): risk = likelihood x severity.
 * Levels use thresholds so every possible score is classified:
 * score <= 4 low, <= 12 medium, otherwise high.
 * Browser global: HirarcRisk. Node: module.exports.
 */
var HirarcRisk = (function () {
  "use strict";

  function isRating(v) {
    return typeof v === "number" && v % 1 === 0 && v >= 1 && v <= 5;
  }

  // L x S, or null unless both are integers 1-5.
  function score(l, s) {
    return (isRating(l) && isRating(s)) ? l * s : null;
  }

  // "low" | "medium" | "high", or null when there is no valid score.
  function level(sc) {
    if (typeof sc !== "number" || !isFinite(sc) || sc < 1) return null;
    if (sc <= 4) return "low";
    if (sc <= 12) return "medium";
    return "high";
  }

  // Convenience: { score, level } for a pair of ratings.
  function assess(l, s) {
    var sc = score(l, s);
    return { score: sc, level: level(sc) };
  }

  return { isRating: isRating, score: score, level: level, assess: assess };
}());

if (typeof module !== "undefined" && module.exports) { module.exports = HirarcRisk; }
