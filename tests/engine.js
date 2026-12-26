/* Engine tests: hand-checked cases + a brute-force sweep of thousands of farms. */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.join(__dirname, "..");
var sb = { window: {} };
vm.createContext(sb);
["js/crops.js", "js/engine.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sb, { filename: f });
});
var KS = sb.window.KS;
var E = KS.engine;

var passed = 0;
var failed = 0;
function check(cond, msg) {
  if (cond) passed++;
  else {
    failed++;
    console.log("  FAIL: " + msg);
  }
}
function near(a, b, tol) {
  return Math.abs(a - b) <= tol;
}
function byId(list, id) {
  return list.filter(function (r) {
    return r.id === id;
  })[0];
}

console.log("Helpers");
check(E.monthsAway(12, 6) === 6, "Dec to Jun is 6 months");
check(E.monthsAway(6, 12) === 6, "Jun to Dec is 6 months");
check(E.monthsAway(3, 3) === 0, "same month is 0");
check(E.monthsAway(11, 2) === 3, "Nov to Feb is 3 months");
check(E.dryIdx(10) === 1 && E.dryIdx(5) === 8 && E.dryIdx(7) === 0, "dry-season index: Oct=1, May=8, Jul=0 (monsoon)");

var base = { type: "crop", soil: "black", ph: { kind: "neutral", value: 7.2 }, acres: 2, source: "borewell", lasts: "feb", pump: 4 };

console.log("Water supply");
check(near(E.supplyMmPerDay(base), 3.558, 0.01), "borewell 4 h on 2 acres = 3.56 mm/day (28,800 L / 8,094 m2)");
check(E.supplyMmPerDay({ source: "rain", acres: 2, pump: null }) === 0, "rain only gives 0 from pump");
check(near(E.supplyMmPerDay({ source: "river", acres: 1, pump: 1 }), 6 * 3600 / 4046.86, 0.01), "river 1 h on 1 acre");

console.log("Crop farm, borewell lasting to February, planning in December");
var r = E.recommend(base, 12);
check(r.length === 82 && r.every(function (x) { return x.type === "crop"; }), "all 82 crops are listed (no fruit, no vegetable)");
check(byId(r, "onion").rightNow === true, "onion: December is the right time");
check(byId(r, "onion").water.shortMonths === 1, "onion planted in Dec: water ends 1 month early (March)");
check(byId(r, "onion").verdict === "maybe", "onion is 'maybe'");
check(near(byId(r, "onion").water.fitAcres, 1.1, 0.11), "onion: about 1.1 acre can be watered at peak");
check(byId(r, "soybean").sowMonth === 6 && byId(r, "soybean").monthsAway === 6, "soybean waits for June");
check(byId(r, "cotton").sowMonth === 6, "cotton picks June (summer plan would run short of water)");
check(byId(r, "cotton").water.rainfed === true, "cotton in June counts as rain-grown");

console.log("Crop farm, rain only");
var rain = { type: "crop", soil: "black", ph: { kind: "neutral", value: 7.2 }, acres: 2, source: "rain", lasts: null, pump: null };
r = E.recommend(rain, 12);
check(byId(r, "onion").verdict === "no" && byId(r, "onion").parts.water === 0, "onion needs irrigation: not recommended");
check(byId(r, "onion").score <= 45, "blocked plant is capped at 45");
check(byId(r, "soybean").verdict !== "no", "soybean can grow on rain");
check(byId(r, "soybean").reasons[0].key === "r_rain_only_ok", "soybean explains it is rain-fed");
check(E.profit(KS.crops.get("soybean"), rain).perAcre === 7900, "soybean rain-fed profit is about Rs 7,900 per acre");

console.log("Fruit farm");
var fruit = { type: "fruit", soil: "black", ph: { kind: "neutral", value: 7.2 }, acres: 2, source: "borewell", lasts: "feb", pump: 4 };
r = E.recommend(fruit, 12);
check(r.length === 78 && r.every(function (x) { return x.type === "fruit"; }), "all 78 fruit trees are listed (and no crop)");
check(byId(r, "pomegranate").water.shortMonths === 3, "pomegranate: water ends 3 months early");
check(byId(r, "pomegranate").verdict === "no" && byId(r, "pomegranate").score === 45, "pomegranate blocked by water, capped at 45");
check(byId(r, "guava").water.shortMonths === 2, "guava: water ends 2 months early");
check(byId(r, "guava").verdict === "maybe", "guava is 'maybe'");
// niche plants (small market, special climate): never "good", always carry the warning reason
(function () {
  var nicheIds = KS.crops.list.filter(function (c) { return c.niche; }).map(function (c) { return c.id; });
  check(nicheIds.length >= 60, "niche plants are flagged (" + nicheIds.length + ")");
  var bad = 0;
  ["crop", "vegetable", "fruit"].forEach(function (t) {
    for (var m = 1; m <= 12; m++) {
      E.recommend({ type: t, soil: "black", ph: 7.2, acres: 2, source: "well", lasts: 12, pump: 4 }, m).forEach(function (x) {
        if (nicheIds.indexOf(x.id) !== -1) {
          var has = x.reasons.some(function (r) { return r.key === "r_niche"; });
          if (x.verdict === "good" || !has) bad++;
        } else if (x.reasons.some(function (r) { return r.key === "r_niche"; })) bad++;
      });
    }
  });
  check(bad === 0, "niche plants are never 'good' and carry r_niche; others do not");
  var top = E.recommend({ type: "crop", soil: "black", ph: 7.2, acres: 2, source: "well", lasts: 12, pump: 4 }, 6)[0];
  check(nicheIds.indexOf(top.id) === -1, "the top crop is not a niche plant");
})();

// a price that was not confirmed (priceRough) is judged on the weak-market price, never on a good day
var roughOk = true;
KS.crops.list.forEach(function (c) {
  if (c.priceRough) {
    var pr = E.profit(c, { source: "well" });
    var expectedPrice = Math.round(c.priceLow / 50) * 50;
    if (pr.price !== expectedPrice) roughOk = false;
  } else if (c.msp === false && /Rough/.test(c.priceNote || "")) roughOk = false;
});
check(roughOk, "every plant with a rough price is ranked on its weak-market price, and none was missed");
var rich = { type: "fruit", soil: "red", ph: { kind: "neutral", value: 7.0 }, acres: 2, source: "well", lasts: "all", pump: 8 };
r = E.recommend(rich, 12);
check(r[0].id === "pomegranate" && r[0].verdict === "good", "with plenty of water, pomegranate ranks first and is 'good'");
check(r[0].score > r[1].score, "ranked highest score first");
var rainFruit = E.recommend({ type: "fruit", soil: "red", ph: { kind: "neutral", value: 7 }, acres: 1, source: "rain", lasts: null, pump: null }, 3);
check(rainFruit.every(function (x) { return x.verdict === "no"; }), "fruit trees on rain only: not recommended");

console.log("Unknowns");
var unk = { type: "crop", soil: "unknown", ph: { kind: "unknown", value: null }, acres: 1, source: "river", lasts: "all", pump: 6 };
r = E.recommend(unk, 6);
var soy = byId(r, "soybean");
check(soy.parts.soil === 60 && soy.parts.ph === 60, "unknown soil and pH score 60");
check(soy.reasons.some(function (x) { return x.key === "r_soil_unknown"; }), "asks for soil type");
check(soy.reasons.some(function (x) { return x.key === "r_ph_unknown"; }), "asks for a soil test");
var acid = E.evaluate(KS.crops.get("soybean"), { type: "crop", soil: "black", ph: { kind: "acid", value: null }, acres: 1, source: "rain", pump: null }, 6);
check(acid.parts.ph === 65, "pH 'acid' with no value is treated as 6.0, which is a bit low for soybean (65)");
var bad = E.evaluate(KS.crops.get("soybean"), { type: "crop", soil: "black", ph: { kind: "acid", value: 4.5 }, acres: 1, source: "rain", pump: null }, 6);
check(bad.parts.ph === 20, "pH 4.5 is bad for soybean (20)");

console.log("Planning month changes the answer");
var june = byId(E.recommend(base, 6), "soybean");
check(june.rightNow === true && june.score > byId(E.recommend(base, 12), "soybean").score, "soybean scores higher when planning in June than in December");

console.log("Weights add up");
var sum = 0;
Object.keys(E.WEIGHTS).forEach(function (k) {
  sum += E.WEIGHTS[k];
});
check(near(sum, 1, 1e-9), "weights sum to 100%");

console.log("Sweep of every kind of farm");
var combos = 0;
var types = ["crop", "vegetable", "fruit"];
var soils = ["black", "red", "light", "unknown"];
var phs = [
  { kind: "acid", value: null },
  { kind: "neutral", value: null },
  { kind: "alkaline", value: null },
  { kind: "unknown", value: null },
  { kind: "neutral", value: 3 },
  { kind: "alkaline", value: 10 }
];
var sources = ["well", "borewell", "river", "pond", "rain"];
var lasts = ["all", "dec", "feb", "apr", "jun"];
var pumps = [1, 4, 12, 24];
var acresList = [0.1, 2, 500];
var problems = 0;
types.forEach(function (type) {
  soils.forEach(function (soil) {
    phs.forEach(function (ph) {
      sources.forEach(function (source) {
        lasts.forEach(function (l) {
          if (source === "rain" && l !== "all") return;
          pumps.forEach(function (pump) {
            if (source === "rain" && pump !== 4) return;
            acresList.forEach(function (acres) {
              var farm = {
                type: type,
                soil: soil,
                ph: ph,
                acres: acres,
                source: source,
                lasts: source === "rain" ? null : l,
                pump: source === "rain" ? null : pump
              };
              for (var m = 1; m <= 12; m++) {
                var list = E.recommend(farm, m);
                combos++;
                var expected = type === "crop" ? 82 : type === "vegetable" ? 79 : 78;
                if (list.length !== expected) problems++;
                for (var i = 0; i < list.length; i++) {
                  var x = list[i];
                  var okNum =
                    isFinite(x.score) && x.score === Math.round(x.score) && x.score >= 0 && x.score <= 100 &&
                    isFinite(x.profit.perAcre) && x.reasons.length >= 4 && x.sowMonth >= 1 && x.sowMonth <= 12 &&
                    x.monthsAway >= 0 && x.monthsAway <= 11;
                  if (!okNum) problems++;
                  if (["good", "maybe", "no"].indexOf(x.verdict) === -1) problems++;
                  if (x.parts.water <= 20 && (x.verdict !== "no" || x.score > 45)) problems++;
                  if (i > 0 && list[i - 1].score < x.score) problems++;
                  if (x.verdict === "good" && x.score < 70) problems++;
                  x.reasons.forEach(function (rr) {
                    if (typeof rr.key !== "string" || ["good", "warn", "bad"].indexOf(rr.tone) === -1) problems++;
                    if (rr.params) {
                      Object.keys(rr.params).forEach(function (k) {
                        var v = rr.params[k];
                        if (typeof v === "number" && !isFinite(v)) problems++;
                      });
                    }
                  });
                }
              }
            });
          });
        });
      });
    });
  });
});
check(problems === 0, combos + " farm and month combinations all give sane results (" + problems + " problems)");

console.log("\n" + passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
