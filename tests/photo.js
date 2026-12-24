/* Day 4 tests: what a farmer says (voice) and the photo-check advice rules. */
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.join(__dirname, "..");
var passed = 0;
var failed = 0;
function check(c, name) {
  if (c) passed++;
  else {
    failed++;
    console.log("  FAIL: " + name);
  }
}

var sb = { window: {}, console: console };
sb.window.window = sb.window;
vm.createContext(sb);
["js/i18n.js", "js/i18n2.js", "js/i18n3.js", "js/i18n4.js", "js/voice.js", "js/photo.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sb, { filename: f });
});
var KS = sb.window.KS;
var V = KS.voice;
var P = KS.photo;
var STR = KS.i18n.STR;

/* ---------- 1. every answer can be said in all three languages ---------- */
console.log("1. Word lists");
Object.keys(V.TABLES).forEach(function (tid) {
  Object.keys(V.TABLES[tid]).forEach(function (val) {
    if (val === "allowNeg") return;
    var e = V.TABLES[tid][val];
    check(e.en && e.en.length >= 2, tid + "/" + val + " has English words");
    check(e.mr && e.mr.length >= 1, tid + "/" + val + " has Marathi words");
    check(e.hi && e.hi.length >= 1, tid + "/" + val + " has Hindi words");
    (e.mr || []).concat(e.hi || []).forEach(function (w) {
      check(/[\u0900-\u097F]/.test(w), tid + "/" + val + ": '" + w + "' should be Devanagari");
    });
  });
});

/* the screen questions and the word tables must list the same answers */
var screensSrc = fs.readFileSync(path.join(root, "js/screens.js"), "utf8");
var QS = [];
var re = /\{ id: "([a-z]+)", q: "q_[a-z]+", opts: \[(.*?)\] \}/g;
var m;
while ((m = re.exec(screensSrc))) {
  QS.push({ id: m[1], vals: (m[2].match(/\["([a-z]+)"/g) || []).map(function (x) { return x.slice(2, -1); }) });
}
check(QS.length === 5, "found the 5 check-in questions in screens.js");
QS.forEach(function (q) {
  var have = Object.keys(V.TABLES[q.id] || {}).filter(function (k) { return k !== "allowNeg"; }).sort().join(",");
  check(have === q.vals.slice().sort().join(","), "voice table '" + q.id + "' lists the same answers as the question (" + have + ")");
});
var photoSteps = [{ table: P.WHAT.table, opts: P.WHAT.opts }, { table: P.SPREAD.table, opts: P.SPREAD.opts }];
Object.keys(P.DETAIL).forEach(function (k) { photoSteps.push({ table: P.DETAIL[k].table, opts: P.DETAIL[k].opts }); });
photoSteps.forEach(function (s) {
  var have = Object.keys(V.TABLES[s.table] || {}).filter(function (k) { return k !== "allowNeg"; }).sort().join(",");
  check(have === s.opts.map(function (o) { return o[0]; }).sort().join(","), "voice table '" + s.table + "' lists the same answers as the photo question");
  s.opts.forEach(function (o) {
    check(!!STR[o[1]], "text exists for " + o[1]);
  });
});
check(P.SPREAD_WEED.opts.map(function (o) { return o[0]; }).join() === P.SPREAD.opts.map(function (o) { return o[0]; }).join(), "weed spread uses the same answer values");

/* ---------- 2. what a farmer says ---------- */
console.log("2. Understanding speech");
function says(table, text, want) {
  var got = V.match(table, [text]);
  check(got === want, "'" + text + "' in " + table + " should be " + want + ", got " + got);
}
// English
says("moisture", "it is dry", "dry");
says("moisture", "Slightly moist.", "ok");
says("moisture", "very wet and muddy", "wet");
says("leaves", "they are turning yellow", "yellow");
says("leaves", "green and fresh", "green");
says("leaves", "drooping", "droop");
says("leaves", "I see spots", "spots");
says("weeds", "very few", "few");
says("weeds", "a lot of weeds", "many");
says("weeds", "no weeds", "few");
says("pests", "yes", "yes");
says("pests", "No", "no");
says("pests", "no insects", "no");
says("watered", "today", "today");
says("watered", "yesterday", "today");
says("watered", "2 to 3 days ago", "few");
says("watered", "five days ago", "week");
says("watered", "more than a week ago", "more");
// Marathi
says("moisture", "माती कोरडी आहे", "dry");
says("moisture", "थोडी ओली", "ok");
says("moisture", "ओली आहे चिखल", "wet");
says("leaves", "पाने पिवळी पडली आहेत", "yellow");
says("leaves", "पाने हिरवी आहेत", "green");
says("leaves", "डाग आहेत", "spots");
says("weeds", "खूप तण आहे", "many");
says("weeds", "फार कमी", "few");
says("pests", "हो", "yes");
says("pests", "नाही", "no");
says("pests", "नाही दिसत", "no");
says("watered", "आज", "today");
says("watered", "काल", "today");
says("watered", "आठवड्यापेक्षा जास्त", "more");
// Hindi (with and without the little dots the phone may add)
says("moisture", "मिट्टी सूखी है", "dry");
says("moisture", "गीली है", "wet");
says("leaves", "पत्ते पीले हो गए", "yellow");
says("leaves", "पत्ते मुरझा रहे हैं", "droop");
says("leaves", "धब्बे हैं", "spots");
says("weeds", "बहुत कम", "few");
says("weeds", "बहुत ज़्यादा", "many");
says("weeds", "बहुत ज्यादा", "many");
says("pests", "हाँ", "yes");
says("pests", "हां", "yes");
says("pests", "नहीं", "no");
says("watered", "आज", "today");
says("watered", "दो दिन", "few");
says("watered", "हफ़्ते से ज़्यादा", "more");
// Marathi/Hindi in English letters
says("moisture", "koradi", "dry");
says("moisture", "geeli", "wet");
says("pests", "haan", "yes");
says("pests", "nahi", "no");
// photo questions
says("photo_what", "a leaf", "leaf");
says("photo_what", "पान", "leaf");
says("photo_what", "कीड़े", "bug");
says("photo_what", "तण", "weed");
says("photo_what", "फल", "fruit");
says("photo_leaf", "white powder", "powder");
says("photo_leaf", "holes", "holes");
says("photo_bug", "I can see insects", "seen");
says("photo_bug", "eaten but no insect", "eaten");
says("photo_bug", "sticky", "sticky");
says("photo_weed", "I do not know", "unknown");
says("photo_weed", "climbing creeper", "climb");
says("photo_fruit", "cracking", "crack");
says("photo_fruit", "falling", "drop");
says("photo_spread", "a few", "few");
says("photo_spread", "most of the field", "most");
says("photo_spread", "about half", "half");

/* ---------- 3. when it must NOT guess ---------- */
console.log("3. Unclear speech");
function unclear(table, text) {
  var got = V.match(table, [text]);
  check(got === null, "'" + text + "' in " + table + " must be unclear, got " + got);
}
unclear("moisture", "");
unclear("moisture", "   ");
unclear("moisture", "banana");
unclear("moisture", "dry and wet");                 // two answers at once
unclear("moisture", "not dry");                     // "not" must not turn into the opposite answer
unclear("moisture", "it is not wet");
unclear("moisture", "नाही कोरडी");
unclear("moisture", "सूखी नहीं");
unclear("leaves", "not yellow");
unclear("leaves", "yellow and green");
unclear("watered", "sometime");
unclear("photo_spread", "not many");
check(V.match("moisture", null) === null, "null speech is unclear");
check(V.match("moisture", []) === null, "no guesses at all is unclear");
check(V.match("nonexistent", ["dry"]) === null, "unknown question is unclear");
check(V.match("moisture", ["banana", "it is dry"]) === "dry", "the second guess of the phone is used when the first is unclear");
check(V.match("moisture", ["it is dry", "very wet"]) === "dry", "the first clear guess wins");
// 'many' must not be taken from the word 'many' inside another word
unclear("weeds", "manyana");
// short keywords must match whole words only: "no" must not match inside "know"
check(V.match("pests", ["I know"]) === null, "'no' is not found inside 'know'");

/* ---------- 4. photo advice rules ---------- */
console.log("4. Photo advice");
var DETAILS = {};
Object.keys(P.DETAIL).forEach(function (k) { DETAILS[k] = P.DETAIL[k].opts.map(function (o) { return o[0]; }); });
var SPREADS = ["few", "half", "most"];
var allKeys = {};
var combos = 0;
Object.keys(DETAILS).forEach(function (what) {
  DETAILS[what].forEach(function (detail) {
    SPREADS.forEach(function (spread) {
      combos++;
      var r = P.diagnose({ what: what, detail: detail, spread: spread });
      var tag = what + "/" + detail + "/" + spread;
      check(!!r, tag + " gives advice");
      if (!r) return;
      check(r.items.length >= 2 && r.items.length <= 7, tag + " has a sensible number of lines (" + r.items.length + ")");
      check(["watch", "soon", "urgent"].indexOf(r.urgency) !== -1, tag + " has an urgency");
      check(r.urgency === { few: "watch", half: "soon", most: "urgent" }[spread], tag + " urgency follows how much of the field is hit");
      var keys = r.items.map(function (i) { return i.key; });
      check(keys.length === new Set(keys).size, tag + " has no repeated line");
      check(r.items.some(function (i) { return i.kind === "do"; }), tag + " has something to do");
      r.items.forEach(function (i) {
        allKeys[i.key] = 1;
        check(STR[i.key] && STR[i.key].en && STR[i.key].mr && STR[i.key].hi, tag + " text " + i.key + " exists in 3 languages");
        check(i.kind === "do" || i.kind === "dont", tag + " kind is do or dont");
      });
      // never "do" and "dont" for the same line
      check(!r.items.some(function (i) { return keys.filter(function (k) { return k === i.key; }).length > 1; }), tag + " no line twice");
      if (what !== "weed") {
        check(keys.indexOf("pd_kvk") !== -1, tag + ": always says to show it at the Krishi Kendra");
        check(keys.indexOf("a_dont_spray_blind") !== -1, tag + ": always says do not spray blindly");
      } else {
        check(keys.indexOf("pd_weedkiller_dont") !== -1, tag + ": weed advice warns about weedkillers");
        check(keys.indexOf("pd_weed_seed_dont") !== -1, tag + ": weed advice warns not to wait for seeds");
      }
    });
  });
});
check(combos === 6 * 3 + 3 * 3 + 4 * 3 + 4 * 3, "all " + combos + " combinations covered");
// bad input
check(P.diagnose(null) === null, "no answers: null");
check(P.diagnose({}) === null, "empty answers: null");
check(P.diagnose({ what: "leaf", detail: "crack", spread: "few" }) === null, "a fruit answer is not allowed for a leaf");
check(P.diagnose({ what: "tree", detail: "spots", spread: "few" }) === null, "unknown thing: null");
check(P.diagnose({ what: "leaf", detail: "spots", spread: "lots" }) === null, "unknown spread: null");
check(P.diagnose({ what: "leaf", detail: "spots" }) === null, "missing spread: null");
// the steps
check(P.stepFor(0, {}).id === "what", "step 0 asks what");
check(P.stepFor(1, { what: "bug" }).table === "photo_bug", "step 1 depends on the choice");
check(P.stepFor(1, {}) === null, "step 1 without a choice: null");
check(P.stepFor(2, { what: "weed" }) === P.SPREAD_WEED, "weeds get their own 'how much' question");
check(P.stepFor(2, { what: "leaf" }) === P.SPREAD, "others get the plant count question");
check(P.stepFor(3, { what: "leaf" }) === null, "no step 3");

/* ---------- 5. safety: no chemical names, no doses ---------- */
console.log("5. Safety of the texts");
var BAD_WORDS = /pesticide|insecticide|fungicide|herbicide|acaricide|nematicide|neem|mancozeb|imidacloprid|chlorpyrifos|cypermethrin|carbendazim|glyphosate|paraquat|atrazine|monocrotophos|profenofos|emamectin|copper oxychloride|sulphur|sulfur|bordeaux|urea|dap\b|npk/i;
var DOSE = /\d+\s*(ml|mls|millilit|litre|liter|l\b|g\b|gm|gram|kg|kilo|%|percent|ppm|tbsp|tsp|spoon)|per\s+(litre|liter|acre|hectare|tank|pump)|dose|dosage|मात्रा|मिली|ग्रॅम|ग्राम|लिटर/i;
Object.keys(allKeys).concat(["a_dont_spray_blind", "ph_honest", "ph_private"]).forEach(function (k) {
  ["en", "mr", "hi"].forEach(function (l) {
    var t = STR[k][l];
    check(!BAD_WORDS.test(t), k + " (" + l + ") must not name a chemical: " + t.slice(0, 50));
    check(!DOSE.test(t), k + " (" + l + ") must not give a dose: " + t.slice(0, 50));
  });
});
// every new text in i18n4, not only the ones used above
var i4 = fs.readFileSync(path.join(root, "js/i18n4.js"), "utf8");
var keys4 = (i4.match(/^\s{4}([a-z_0-9]+): \{/gm) || []).map(function (x) { return x.replace(/[\s{:]/g, ""); });
check(keys4.length > 90, "read the Day 4 text keys (" + keys4.length + ")");
keys4.forEach(function (k) {
  ["en", "mr", "hi"].forEach(function (l) {
    var t = (STR[k] && STR[k][l]) || "";
    check(!BAD_WORDS.test(t) && !DOSE.test(t), "i18n4 text " + k + " (" + l + ") is free of chemical names and doses");
  });
});

console.log("\n" + passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
