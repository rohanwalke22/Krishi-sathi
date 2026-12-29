/* Static checks: JS syntax, HTML tag balance, translations complete. */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.join(__dirname, "..");
var failures = 0;
function fail(msg) {
  failures++;
  console.log("  FAIL: " + msg);
}
function ok(msg) {
  console.log("  ok:   " + msg);
}

/* 1. JS syntax */
console.log("JS syntax");
["js/i18n.js", "js/i18n2.js", "js/i18n3.js", "js/i18n4.js", "js/config.js", "js/crops.js", "js/engine.js", "js/places.js", "js/weather.js", "js/advice.js", "js/voice.js", "js/photo.js", "js/ai.js", "js/library.js", "js/storage.js", "js/speech.js", "js/ui.js", "js/screens.js", "js/app.js", "sw.js"].forEach(function (f) {
  try {
    new vm.Script(fs.readFileSync(path.join(root, f), "utf8"), { filename: f });
    ok(f);
  } catch (e) {
    fail(f + " -> " + e.message);
  }
});

/* 2. JSON files */
console.log("JSON");
try {
  var m = JSON.parse(fs.readFileSync(path.join(root, "manifest.json"), "utf8"));
  m.icons.forEach(function (i) {
    if (!fs.existsSync(path.join(root, i.src))) fail("missing icon " + i.src);
  });
  ok("manifest.json and its icons");
} catch (e) {
  fail("manifest.json -> " + e.message);
}

/* 3. HTML tag balance */
console.log("HTML balance");
var html = fs.readFileSync(path.join(root, "index.html"), "utf8");
var VOID = { meta: 1, link: 1, br: 1, img: 1, input: 1, hr: 1 };
var stack = [];
var re = /<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?>/g;
var mt;
var balanced = true;
while ((mt = re.exec(html))) {
  var tag = mt[1].toLowerCase();
  if (VOID[tag] || /\/>$/.test(mt[0])) continue;
  if (mt[0].charAt(1) === "/") {
    var top = stack.pop();
    if (top !== tag) {
      fail("closing </" + tag + "> but expected </" + top + ">");
      balanced = false;
      break;
    }
  } else {
    stack.push(tag);
  }
}
if (balanced && stack.length) fail("unclosed tags: " + stack.join(", "));
else if (balanced) ok("index.html tags balanced");
["css/style.css", "js/i18n.js", "js/i18n2.js", "js/i18n3.js", "js/i18n4.js", "js/config.js", "js/crops.js", "js/engine.js", "js/places.js", "js/weather.js", "js/advice.js", "js/voice.js", "js/photo.js", "js/ai.js", "js/library.js", "js/storage.js", "js/speech.js", "js/ui.js", "js/screens.js", "js/app.js", "manifest.json"].forEach(function (f) {
  if (html.indexOf(f) === -1) fail("index.html does not reference " + f);
});
// script order matters: texts, data and engine must load before the screens
var order = ["js/i18n.js", "js/i18n2.js", "js/i18n3.js", "js/i18n4.js", "js/config.js", "js/crops.js", "js/engine.js", "js/places.js", "js/weather.js", "js/advice.js", "js/voice.js", "js/photo.js", "js/ai.js", "js/library.js", "js/storage.js", "js/ui.js", "js/screens.js", "js/app.js"].map(function (f) { return html.indexOf(f); });
if (order.some(function (v, i) { return i > 0 && v < order[i - 1]; })) fail("scripts are loaded in the wrong order in index.html");
else ok("script order in index.html");
// the service worker must cache every script the page loads
var swText = fs.readFileSync(path.join(root, "sw.js"), "utf8");
(html.match(/js\/[a-z0-9]+\.js/g) || []).forEach(function (f) {
  if (swText.indexOf("\"" + f + "\"") === -1) fail("sw.js does not cache " + f);
});

/* 4. Translations */
console.log("Translations");
var sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, "js/i18n.js"), "utf8"), sandbox);
vm.runInContext(fs.readFileSync(path.join(root, "js/i18n2.js"), "utf8"), sandbox);
vm.runInContext(fs.readFileSync(path.join(root, "js/i18n3.js"), "utf8"), sandbox);
vm.runInContext(fs.readFileSync(path.join(root, "js/i18n4.js"), "utf8"), sandbox);
var I = sandbox.window.KS.i18n;
var keys = Object.keys(I.STR);
var langs = ["en", "mr", "hi"];
var missing = 0;
keys.forEach(function (k) {
  langs.forEach(function (l) {
    var v = I.STR[k][l];
    if (typeof v !== "string" || !v.trim()) {
      fail(k + " missing in " + l);
      missing++;
    }
  });
  // placeholders {x} must be the same in all languages
  var ph = function (s) {
    return (s.match(/\{\w+\}/g) || []).sort().join(",");
  };
  var base = ph(I.STR[k].en || "");
  langs.forEach(function (l) {
    if (I.STR[k][l] && ph(I.STR[k][l]) !== base) fail(k + " placeholders differ in " + l);
  });
  // Marathi and Hindi must contain Devanagari (not copied English)
  ["mr", "hi"].forEach(function (l) {
    var v = (I.STR[k][l] || "").replace(/\{\w+\}/g, "").replace(/Open-Meteo\.com/g, "");
    if (/[a-zA-Z]{4,}/.test(v) && !/[ऀ-ॿ]/.test(v)) fail(k + " in " + l + " looks untranslated");
  });
});
if (!missing) ok(keys.length + " texts, all present in English, Marathi, Hindi");
if (I.MONTHS.en.length !== 12 || I.MONTHS.mr.length !== 12 || I.MONTHS.hi.length !== 12) fail("month lists must have 12 names");
else ok("month names (12 each)");

/* 5. Every key used in code exists */
console.log("Keys used in code");
var code = ["js/screens.js", "js/app.js"].map(function (f) {
  return fs.readFileSync(path.join(root, f), "utf8");
}).join("\n");
var used = {};
var r2 = /\bT\(\s*"([a-z_0-9]+)"\s*[,)]/g;
while ((mt = r2.exec(code))) used[mt[1]] = 1;
var r3 = /ui\.T\(\s*"([a-z_0-9]+)"\s*[,)]/g;
while ((mt = r3.exec(code))) used[mt[1]] = 1;
// keys written inside the engine and the crop data
["js/engine.js", "js/crops.js", "js/advice.js", "js/photo.js"].forEach(function (f) {
  var txt = fs.readFileSync(path.join(root, f), "utf8");
  var r4 = /"((?:r|crop|st|t|a|pd|ph|ai)_[a-z_0-9]+)"/g;
  var mm;
  while ((mm = r4.exec(txt))) used[mm[1]] = 1;
});
// dynamic keys
["good", "maybe", "no"].forEach(function (s) { used["verdict_" + s] = 1; });
["now", "soon", "wait_rain", "skip_wet", "stop", "ok", "rain_only_dry"].forEach(function (s) { used["act_" + s] = 1; });
["watch", "soon", "urgent"].forEach(function (s) { used["ph_urg_" + s] = 1; });
["low", "medium", "high"].forEach(function (s) { used["ai_conf_" + s] = 1; });
["ai_err_net", "ai_err_limit", "ai_err_busy", "ai_err_big", "ai_notplant", "ai_unclear"].forEach(function (k) { used[k] = 1; });
["v_denied", "v_error"].forEach(function (s) { used[s] = 1; });
// every question, answer and stage tip is listed in the screens / crop data
var qs = fs.readFileSync(path.join(root, "js/screens.js"), "utf8");
var r5 = /\["[a-z]+", "((?:q|m|l|w|p|wt)_[a-z_]+)"\]/g;
var mq;
while ((mq = r5.exec(qs))) used[mq[1]] = 1;
var r6 = /q: "(q_[a-z_]+)"/g;
while ((mq = r6.exec(qs))) used[mq[1]] = 1;
["black", "red", "light"].forEach(function (s) { used["soil_" + s] = 1; });
used["dont_know"] = 1;
["acid", "neutral", "alkaline"].forEach(function (s) { used["ph_" + s] = 1; used["phs_" + s] = 1; });
["well", "borewell", "river", "pond", "rain"].forEach(function (s) { used["src_" + s] = 1; });
["all", "dec", "feb", "apr", "jun"].forEach(function (s) { used["last_" + s] = 1; });
["crop", "fruit"].forEach(function (s) { used["val_type_" + s] = 1; });
var bad = 0;
Object.keys(used).forEach(function (k) {
  if (!I.STR[k]) {
    fail("code uses text key '" + k + "' that does not exist");
    bad++;
  }
});
if (!bad) ok(Object.keys(used).length + " keys used, all defined");

console.log(failures ? "\n" + failures + " CHECK(S) FAILED" : "\nAll static checks passed");
process.exit(failures ? 1 : 0);
