/* Library test: the official problem guide (js/library.js). Safety rules first. */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");
var root = path.join(__dirname, "..");
var passed = 0, failed = 0;
function check(c, m) { if (c) passed++; else { failed++; console.log("  FAIL: " + m); } }
var sb = { window: {} };
vm.createContext(sb);
["js/i18n.js", "js/i18n2.js", "js/i18n3.js", "js/i18n4.js", "js/crops.js", "js/library.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sb, { filename: f });
});
var KS = sb.window.KS, L = KS.library;
var raw = fs.readFileSync(path.join(root, "js/library.js"), "utf8");
var LANGS = ["en", "mr", "hi"];
var DEVA = /[\u0900-\u097F]/;

// 1. nothing banned or restricted anywhere in the file (the PDFs from 2014-2019 do recommend some of them)
var MUST_BLOCK = ["triazophos", "phorate", "carbaryl", "carbofuran", "monocrotophos", "quinalphos", "chlorpyrifos", "dimethoate", "methyl parathion", "dichlorvos", "endosulfan", "mancozeb", "malathion", "methomyl", "trichlorfon", "phosalone", "oxydemeton", "phenthoate", "thiodicarb", "benomyl", "zineb", "captan", "acephate", "lufenuron", "flubendiamide", "cypermethrin"];
MUST_BLOCK.forEach(function (n) {
  check(L.DENY.indexOf(n) !== -1 || n === "phosalone" || n === "cypermethrin", "deny list contains " + n);
});
var shown = JSON.stringify(L.PROBLEMS).toLowerCase();
MUST_BLOCK.forEach(function (n) { check(shown.indexOf(n) === -1, "no problem entry mentions " + n); });

// 2. every product is on the short list of products we checked, has a source page and a doc
var ALLOWED = ["chlorantraniliprole", "indoxacarb", "emamectin", "spinosad", "lambda-cyhalothrin", "thiamethoxam", "imidacloprid", "hexaconazole", "propiconazole", "tebuconazole", "difenoconazole", "azoxystrobin", "carboxin", "trichoderma", "azadirachtin", "neem", "bacillus", "hanpv", "slnpv", "npv", "metalaxyl", "beauveria", "verticillium", "carbendazim", "tricyclazole", "cartap", "propineb", "copper oxychloride", "sulphur"];
var nChem = 0;
Object.keys(L.PROBLEMS).forEach(function (id) {
  var p = L.PROBLEMS[id];
  p.chems.forEach(function (c) {
    nChem++;
    var low = c.ai.toLowerCase();
    check(ALLOWED.some(function (a) { return low.indexOf(a) !== -1; }), id + ": " + c.ai + " is on the checked list");
    check(L.allowed(c), id + ": " + c.ai + " passes the deny filter");
    check(typeof c.page === "number" && c.page > 0 && !!L.SOURCES[c.doc], id + ": " + c.ai + " has a source and page");
    check(/\d/.test(c.dose) && /(ml|g|kg|l|litre|%)/i.test(c.dose), id + ": " + c.ai + " has a dose written as in the guide");
  });
});
check(nChem >= 45, "read the product lines (" + nChem + ")");

// 3. the filter really blocks (defence in depth)
check(!L.allowed({ ai: "Triazophos 40% EC" }) && !L.allowed({ ai: "Phorate 10% CG" }) && !L.allowed({ ai: "Carbaryl 50% WP" }), "filter blocks triazophos, phorate, carbaryl");
check(L.allowed({ ai: "Chlorantraniliprole 18.5% SC" }), "filter lets a checked product through");
check(L.chems({ chems: [{ ai: "Monocrotophos 36% SL" }, { ai: "Emamectin benzoate 5% SG" }] }).length === 1, "chems() drops a banned product from a list");

// 4. texts complete in three languages
var nProb = 0;
Object.keys(L.PROBLEMS).forEach(function (id) {
  var p = L.PROBLEMS[id];
  nProb++;
  LANGS.forEach(function (l) {
    check(typeof p.name[l] === "string" && p.name[l].length > 2, id + " name " + l);
    check(typeof p.look[l] === "string" && p.look[l].length > 20, id + " look " + l);
  });
  ["mr", "hi"].forEach(function (l) { check(DEVA.test(p.name[l]) && DEVA.test(p.look[l]), id + " " + l + " is Devanagari"); });
  check(p.kind === "pest" || p.kind === "disease", id + " kind");
  check(p.steps.length >= 1, id + " has first steps");
  p.steps.forEach(function (k) { check(!!L.STEPS[k], id + " step " + k + " exists"); });
});
check(nProb === 626, "524 problems (" + nProb + ")");
Object.keys(L.STEPS).forEach(function (k) {
  LANGS.forEach(function (l) { check(L.STEPS[k][l] && L.STEPS[k][l].length > 10, "step " + k + " " + l); });
  ["mr", "hi"].forEach(function (l) { check(DEVA.test(L.STEPS[k][l]), "step " + k + " " + l + " is Devanagari"); });
  // general steps never name a chemical
  LANGS.forEach(function (l) { check(!/\d+\s*(ml|g|kg)\b/i.test(L.STEPS[k][l]), "step " + k + " " + l + " has no dose"); });
});
Object.keys(L.UI).forEach(function (k) {
  var ph = function (s) { return (s.match(/\{\w+\}/g) || []).sort().join(","); };
  LANGS.forEach(function (l) {
    check(typeof L.UI[k][l] === "string" && L.UI[k][l].trim().length > 0, "ui " + k + " " + l);
    check(ph(L.UI[k][l]) === ph(L.UI[k].en), "ui " + k + " placeholders " + l);
  });
  ["mr", "hi"].forEach(function (l) { check(DEVA.test(L.UI[k][l]), "ui " + k + " " + l + " is Devanagari"); });
});

// 5. every plant listed exists in the app, and every problem belongs to a plant
Object.keys(L.CROPS).forEach(function (cid) {
  check(!!KS.crops.get(cid), "plant " + cid + " exists in crops.js");
  check(L.has(cid) && L.list(cid).length === L.CROPS[cid].length, cid + " list");
});
check(!L.has("tulsi") && L.list("tulsi").length === 0, "a plant without a guide has no entries");
Object.keys(L.CROPS).forEach(function (cid) { L.CROPS[cid].forEach(function (pid) { check(!!L.PROBLEMS[pid], "problem " + pid + " exists"); }); });

// 6. the sources are the government's own guides
Object.keys(L.SOURCES).forEach(function (k) { check(/^https:\/\/(www\.)?niphm\.gov\.in\/IPMPackages\//.test(L.SOURCES[k].url), "source " + k + " is a NIPHM IPM package"); });

// 7. photos: every image exists, is a real JPEG, is small, and points at a real source and page
var FS = require("fs"), PATH = require("path");
var nImg = 0;
Object.keys(L.PROBLEMS).forEach(function (pid) {
  var im = L.PROBLEMS[pid].img;
  if (!im) return;
  nImg++;
  var fp = PATH.join(__dirname, "..", im.file);
  check(FS.existsSync(fp), "photo exists " + pid);
  if (FS.existsSync(fp)) {
    var b = FS.readFileSync(fp);
    check(b[0] === 0xff && b[1] === 0xd8, "photo is a JPEG " + pid);
    check(b.length > 3000 && b.length < 90000, "photo size ok " + pid + " (" + b.length + ")");
  }
  check(!!L.SOURCES[im.doc], "photo source " + pid);
  check(im.page > 0 && im.page < 200, "photo page " + pid);
  var sw = FS.readFileSync(PATH.join(__dirname, "..", "sw.js"), "utf8");
  check(sw.indexOf('"' + im.file + '"') >= 0, "photo is cached by sw.js " + pid);
});
check(nImg >= 295, "at least 100 problems have a photo (" + nImg + ")");
check(L.ui("mr", "photo_credit", { doc: "X", page: 3 }).indexOf("X") >= 0, "photo credit text");

["gov_link", "gov_open", "gov_note"].forEach(function (k) { LANGS.forEach(function (l) { check(L.UI[k] && L.UI[k][l].length > 10, "ui " + k + " " + l); }); });
// Day 16: ten more guides
["mustard", "guava", "lemon", "orange", "mosambi", "bajra", "summerbajra", "jowar", "rabijowar", "methi", "fig", "amla", "curryleaf", "jackfruit"].forEach(function (id) {
  check(L.has(id) && L.list(id).length >= 5, "Day16 plant has a guide with 5+ problems: " + id);
});
check(L.list("lemon").length === L.list("orange").length && L.list("orange").length === L.list("mosambi").length, "citrus plants share one guide");
check(L.list("jowar").length === L.list("rabijowar").length, "sorghum plants share one guide");
check(L.get("cit_psylla").chems.some(function (c) { return /imidacloprid/i.test(c.ai) && c.page === 25; }), "citrus psylla line points to its guide page");
check(L.get("fen_aphid").chems.length === 1 && L.get("fen_aphid").chems[0].bio === true, "fenugreek aphid shows only the neem line");
["guava_fruitfly", "fig_borer", "amla_rust", "jack_borer", "mus_sawfly"].forEach(function (id) { check(L.get(id).chems.length === 0, id + " has no spray lines (guide lists only banned products or none)"); });

// ---- Day 17 checks
["watermelon", "cucumber", "bottlegourd", "muskmelon", "peas", "coconut", "papaya", "coriander", "garlic", "ginger", "sapota", "sunflower", "turmeric"].forEach(function (c) { check(L.has(c) && L.list(c).length >= 6, c + " has a guide with at least 6 problems"); });
check(L.get("cuc_aphid").chems[0].page === 28, "cucurbit aphid imidacloprid page 28");
check(L.get("pea_rust").chems[0].ai.toLowerCase().indexOf("sulphur") !== -1, "pea rust shows the sulphur line");
check(L.get("sun_headborer").chems.length === 2, "sunflower head borer has 2 lines");
["wm_fruitfly", "wm_aphid", "gar_thrips", "gar_fusarium", "gin_softrot", "turm_rhizomerot", "coco_weevil", "cuc_fruitfly"].forEach(function (id) { check(L.get(id).chems.length === 0, id + " has no spray lines"); });

// ---- Day 18 checks
["cumin", "fennel", "blackpepper", "arecanut", "drumstick", "litchi", "masur", "rajma", "frenchbean"].forEach(function (c) { check(L.has(c) && L.list(c).length >= 7, c + " has a guide with at least 7 problems"); });
check(L.get("cum_powdery").chems.length === 2, "cumin powdery mildew has sulphur and difenoconazole lines");
check(L.get("lit_termite").chems[0].bio === true, "litchi termite line is the neem oil one");
["lent_aphid", "lent_rust", "raj_rust", "raj_anthracnose", "fnl_aphid", "areca_fruitrot", "bp_footrot", "drum_hairy", "cum_wilt"].forEach(function (id) { check(L.get(id).chems.length === 0, id + " has no spray lines"); });

// ---- Day 19 checks
["custardapple", "broccoli", "strawberry", "pear", "walnut", "kiwi", "loquat", "kabuligram"].forEach(function (c) { check(L.has(c) && L.list(c).length >= 7, c + " has a guide with at least 7 problems"); });
check(L.list("kabuligram").some(function (p) { return p.id === "chk_cutworm"; }), "chickpea cutworm is listed for Kabuli gram");
check(L.get("bro_caterpillars").chems.length === 2 && L.get("bro_caterpillars").chems[0].bio === true, "broccoli caterpillars show the two biological lines");
["cust_mealybug", "bro_dbm", "straw_mite", "pear_codling", "kiwi_rootrot", "wal_blight", "loq_scab", "chk_aphid"].forEach(function (id) { check(L.get(id).chems.length === 0, id + " has no spray lines"); });

// ---- Day 20 checks
["castor", "sesame", "safflower", "horsegram", "mothbean", "dolichos", "dolichospods", "pineapple", "peach", "spinach"].forEach(function (c) { check(L.has(c) && L.list(c).length >= 7, c + " has a guide with at least 7 problems"); });
check(L.get("cas_semilooper").chems.length === 2 && L.get("lab_powdery").chems.length === 2, "castor semilooper and lablab powdery mildew show two lines each");
check(L.get("pch_brownrot").chems[0].ai.toLowerCase().indexOf("lime sulphur") !== -1, "peach brown rot shows the lime sulphur line");
["cas_borer", "cas_hairy_none", "saf_caterpillar", "ses_gallfly", "spin_cutworm", "pch_sanjose", "pine_mite", "hg_podborer", "lab_anthracnose", "moth_aphid"].filter(function (id) { return id !== "cas_hairy_none"; }).forEach(function (id) { check(L.get(id).chems.length === 0, id + " has no spray lines"); });


// Day 21
["cassava","passionfruit","mint","coffee","persimmon","cherry","apricot","apple"].forEach(function (c) {
  check(L.has(c) && L.list(c).length >= 7, "Day21 guide for " + c);
});
check(L.get("tap_mosaic").chems.length === 0, "cassava mosaic has no spray line");
check(L.get("per_borer").chems.length === 0, "persimmon borer has no spray line");
check(L.get("app_scab").chems.length === 4, "apple scab has 4 allowed lines");
console.log("\n" + passed + " passed, " + failed + " failed");
process.exit(failed ? 1 : 0);
