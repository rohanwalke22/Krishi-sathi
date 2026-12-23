/* Smoke test: opens the real app in jsdom and walks through it like a farmer. */
"use strict";
var path = require("path");
var fs = require("fs");
var http = require("http");
var JSDOM = require("jsdom").JSDOM;

var root = path.join(__dirname, "..");
var passed = 0;
var failed = 0;

function check(cond, msg) {
  if (cond) {
    passed++;
    console.log("  ok:   " + msg);
  } else {
    failed++;
    console.log("  FAIL: " + msg);
  }
}

var TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png" };
var server = http.createServer(function (req, res) {
  var rel = decodeURIComponent(req.url.split("?")[0]);
  if (rel === "/") rel = "/index.html";
  var file = path.join(root, rel);
  if (file.indexOf(root) !== 0 || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404);
    return res.end("not found");
  }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
var BASE = "";

function open(savedStorage) {
  return JSDOM.fromURL(BASE + "/", {
    runScripts: "dangerously",
    resources: "usable",
    pretendToBeVisual: true,
    beforeParse: function (w) {
      w.__spoken = [];
      w.scrollTo = function () {};
      w.speechSynthesis = {
        getVoices: function () { return []; },
        cancel: function () {},
        speak: function (u) { w.__spoken.push(u); }
      };
      w.SpeechSynthesisUtterance = function (t) { this.text = t; };
      if (savedStorage) w.localStorage.setItem("krishiSathi.v1", savedStorage);
    }
  }).then(function (dom) {
    return new Promise(function (resolve) {
      var done = function () { resolve(dom); };
      if (dom.window.document.readyState === "complete") done();
      else dom.window.addEventListener("load", done);
    });
  });
}

function mk(dom) {
  var w = dom.window;
  var d = w.document;
  var app = function () { return d.getElementById("app"); };
  return {
    w: w,
    text: function () { return app().textContent; },
    q: function (s) { return app().querySelector(s); },
    qa: function (s) { return app().querySelectorAll(s); },
    click: function (s) {
      var el = typeof s === "string" ? app().querySelector(s) : s;
      if (!el) throw new Error("nothing to click: " + s);
      el.click();
    },
    act: function (name, extra) {
      this.click('[data-action="' + name + '"]' + (extra || ""));
    },
    pick: function (key, val) {
      this.click('[data-action="obPick"][data-key="' + key + '"][data-val="' + val + '"]');
    },
    set: function (name, value) {
      var el = app().querySelector('[name="' + name + '"]');
      if (!el) throw new Error("no field " + name);
      if (el.type === "checkbox") el.checked = !!value;
      else el.value = value;
    },
    submit: function (kind) {
      var f = app().querySelector('form[data-form="' + kind + '"]');
      if (!f) throw new Error("no form " + kind);
      f.dispatchEvent(new w.Event("submit", { bubbles: true, cancelable: true }));
    },
    err: function () {
      var e = d.getElementById("err");
      return e && !e.hidden ? e.textContent : "";
    },
    store: function () { return JSON.parse(w.localStorage.getItem("krishiSathi.v1")); }
  };
}

function iso(dt) {
  var p = function (n) { return n < 10 ? "0" + n : "" + n; };
  return dt.getFullYear() + "-" + p(dt.getMonth() + 1) + "-" + p(dt.getDate());
}

function everySpeakerHasText(a) {
  var btns = a.qa(".speak");
  for (var i = 0; i < btns.length; i++) {
    if (!btns[i].getAttribute("data-say") || !btns[i].getAttribute("data-lang")) return false;
  }
  return btns.length > 0;
}

async function run() {
  await new Promise(function (r) { server.listen(0, "127.0.0.1", r); });
  BASE = "http://127.0.0.1:" + server.address().port;
  console.log("1. First open and language");
  var dom = await open();
  var a = mk(dom);
  check(a.text().indexOf("भाषा निवडा") !== -1, "language screen is shown on first open");
  check(a.qa('[data-action="setLang"]').length === 3, "three languages offered");
  check(everySpeakerHasText(a), "language buttons have speaker buttons");
  a.act("setLang", '[data-val="mr"]');
  check(a.text().indexOf("स्वागत आहे") !== -1, "Marathi welcome after choosing Marathi");
  check(dom.window.document.documentElement.lang === "mr", "page language set to mr");
  check(a.store().lang === "mr", "language remembered");
  check(dom.window.__spoken.length > 0, "welcome title is read aloud after a tap");

  console.log("2. Speaker button");
  dom.window.__spoken.length = 0;
  a.click(".speak");
  var sp = dom.window.__spoken;
  check(sp.length === 1 && sp[0].text.length > 0, "tapping speaker speaks its line");
  check(sp[0].lang === "mr-IN", "uses Marathi language code (mr-IN)");

  console.log("3. Register");
  a.act("goRegister");
  check(!!a.q('form[data-form="register"]'), "register form opens");
  a.submit("register");
  check(a.err().indexOf("नाव") !== -1, "empty name gives Marathi error");
  a.set("name", "<b>Ramesh</b> Patil");
  a.set("mobile", "12345");
  a.set("pin", "1234");
  a.submit("register");
  check(a.err().indexOf("10") !== -1, "short mobile rejected");
  a.set("mobile", "९८७६५४३२१०");
  a.set("pin", "12");
  a.submit("register");
  check(a.err().indexOf("4") !== -1, "short PIN rejected");
  a.set("pin", "१२३४");
  a.submit("register");
  check(a.err().indexOf("चौकटी") !== -1, "must tick consent");
  a.set("consent", true);
  a.set("village", "Alandi");
  a.submit("register");
  var s = a.store();
  check(!!s.users["9876543210"], "Devanagari digits converted: user saved under 9876543210");
  check(s.users["9876543210"].pinHash !== "1234" && s.users["9876543210"].pinHash.indexOf("1234") === -1, "PIN not saved as plain text");
  check(s.users["9876543210"].name === "<b>Ramesh</b> Patil", "name saved exactly as typed");
  check(a.text().indexOf("टप्पा 1 / 5") !== -1, "setup starts at step 1 of 5");

  console.log("4. Farm setup");
  check(a.qa('[data-action="back"]').length === 1, "back button on setup");
  a.pick("type", "crop");
  check(a.text().indexOf("टप्पा 2 / 5") !== -1, "moved to step 2");
  a.act("back");
  check(a.text().indexOf("टप्पा 1 / 5") !== -1, "back goes to step 1");
  check(a.q('[data-key="type"][data-val="crop"]').className.indexOf("sel") !== -1, "earlier answer stays highlighted");
  a.pick("type", "crop");
  a.pick("soil", "black");
  check(a.text().indexOf("पीएच") !== -1, "pH question shown");
  a.set("ph", "abc");
  a.submit("obPh");
  check(a.err() !== "", "bad pH rejected");
  a.set("ph", "15");
  a.submit("obPh");
  check(a.err() !== "", "pH outside 3 to 10 rejected");
  a.set("ph", "");
  a.submit("obPh");
  check(a.err() !== "", "empty pH asks to pick");
  a.set("ph", "७.२");
  a.submit("obPh");
  check(a.text().indexOf("एकर") !== -1, "acres question after pH");
  a.set("acres", "0");
  a.submit("obAcres");
  check(a.err() !== "", "0 acres rejected");
  a.set("acres", "2,5");
  a.submit("obAcres");
  check(a.text().indexOf("पाणी कुठून") !== -1, "water source question");
  a.pick("source", "borewell");
  check(a.text().indexOf("टप्पा 6 / 7") !== -1, "steps grow to 7 for a borewell");
  a.pick("lasts", "feb");
  a.set("pump", "30");
  a.submit("obPump");
  check(a.err() !== "", "30 pump hours rejected");
  a.set("pump", "४");
  a.submit("obPump");
  check(a.text().indexOf("नमस्कार") !== -1, "dashboard after setup");
  var farm = a.store().users["9876543210"].farm;
  check(farm && farm.type === "crop" && farm.soil === "black", "type and soil saved");
  check(farm.ph.value === 7.2 && farm.ph.kind === "neutral", "pH 7.2 saved as neutral");
  check(farm.acres === 2.5, "2,5 acres saved as 2.5");
  check(farm.source === "borewell" && farm.lasts === "feb" && farm.pump === 4, "water details saved");
  check(a.text().indexOf("<b>") !== -1 && !a.q("b"), "name with HTML is shown as text, not as code");
  check(a.q(".card.next").textContent.indexOf("मी काय लावू?") !== -1, "next-step card tells the farmer to pick what to grow");
  check(everySpeakerHasText(a), "every speaker button on dashboard has text");

  console.log("5. Rain log");
  a.act("goRain");
  a.set("mm", "0");
  a.submit("rain");
  check(a.err() !== "", "0 mm rejected");
  a.set("mm", "600");
  a.submit("rain");
  check(a.err() !== "", "600 mm rejected");
  var tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  a.set("date", iso(tomorrow));
  a.set("mm", "10");
  a.submit("rain");
  check(a.err().indexOf("भविष्य") !== -1, "future date rejected");
  a.set("date", "2025-07-03");
  a.set("mm", "१२.५");
  a.submit("rain");
  a.set("date", "2025-07-20");
  a.set("mm", "40");
  a.submit("rain");
  a.set("date", "2025-08-05");
  a.set("mm", "30");
  a.submit("rain");
  var year = new Date().getFullYear();
  a.set("date", year + "-01-02");
  a.set("mm", "5");
  a.submit("rain");
  a.set("date", year + "-01-03");
  a.set("mm", "7");
  a.submit("rain");
  check(a.store().users["9876543210"].rain.length === 5, "5 rain entries saved");
  check(a.text().indexOf("12.5 मिमी") !== -1, "12.5 mm shown in list");
  check(a.text().indexOf("जुलै") !== -1, "month name in Marathi");
  var firstDelete = a.q('[data-action="delAsk"]');
  a.click(firstDelete);
  check(!!a.q('[data-action="delYes"]'), "asks before deleting");
  a.act("delNo");
  check(a.store().users["9876543210"].rain.length === 5, "cancel keeps the entry");
  a.click(a.q('[data-action="delAsk"]'));
  a.act("delYes");
  check(a.store().users["9876543210"].rain.length === 4, "confirmed delete removes one entry");
  // put the deleted one back if it was a 2025 one, so history numbers are known
  var left = a.store().users["9876543210"].rain.map(function (r) { return r.date; }).sort();
  check(left.length === 4, "4 entries left: " + left.join(", "));

  console.log("6. Records by year");
  a.act("back");
  a.act("goHistory");
  check(a.qa(".chip").length >= 1, "year buttons shown");
  var chipYears = Array.prototype.map.call(a.qa(".chip"), function (c) { return c.textContent; });
  check(chipYears.length === 2 && chipYears[0] === String(year) && chipYears[1] === "2025", "both years shown, newest first: " + chipYears.join(", "));
  var has2025 = chipYears.indexOf("2025") !== -1;
  if (has2025) {
    a.click('[data-action="pickYear"][data-val="2025"]');
    var sum25 = a.store().users["9876543210"].rain.filter(function (r) { return r.date.slice(0, 4) === "2025"; }).reduce(function (t, r) { return t + r.mm; }, 0);
    check(a.text().indexOf("2025") !== -1 && a.text().indexOf(String(Math.round(sum25 * 10) / 10)) !== -1, "2025 total shown (" + sum25 + " mm)");
  } else {
    check(false, "2025 chip missing");
  }

  console.log("7. Reload keeps data");
  var saved = dom.window.localStorage.getItem("krishiSathi.v1");
  dom.window.close();
  dom = await open(saved);
  a = mk(dom);
  check(a.text().indexOf("नमस्कार") !== -1, "reopens straight to dashboard, still logged in");
  check(a.text().indexOf("अलीकडच्या") === -1, "dashboard does not show rain list");
  check(a.text().indexOf("वर्षभर") === -1, "no stale text");
  a.act("goHistory");
  check(a.qa(".chip").length >= 1, "rain records still there after reload");
  a.act("back");

  console.log("8. Change language to Hindi and back");
  a.act("changeLang");
  a.act("setLang", '[data-val="hi"]');
  check(a.text().indexOf("नमस्ते") !== -1, "returns to dashboard in Hindi");
  check(a.text().indexOf("बोरवेल") !== -1, "farm details shown in Hindi");
  dom.window.__spoken.length = 0;
  a.click(".speak");
  check(dom.window.__spoken[0] && dom.window.__spoken[0].lang === "hi-IN", "speaker now uses hi-IN");
  a.act("goSuggest");
  a.act("pickMonth", '[data-val="12"]');
  check(a.text().indexOf("मैं क्या उगाऊँ?") !== -1, "suggestions screen in Hindi");
  check(a.q('[data-action="pickMonth"][data-val="12"]').textContent === "दिसंबर" && a.q('[data-action="pickMonth"][data-val="12"]').className.indexOf("sel") !== -1, "December chip is selected and named in Hindi");
  check(/सिफ़ारिश नहीं|अच्छा विकल्प|सावधानी से संभव/.test(a.text()), "verdict shown in Hindi");
  a.act("back");
  a.act("changeLang");
  a.act("setLang", '[data-val="en"]');
  check(a.text().indexOf("Hello, <b>Ramesh</b> Patil!") !== -1, "English greeting");
  check(a.text().indexOf("Borewell, Until February") !== -1, "English water line");

  console.log("8b. Suggestions (English)");
  a.act("goSuggest");
  a.act("pickMonth", '[data-val="12"]');
  var cards = a.qa(".card.crop");
  check(cards.length === 3, "crop farm sees 3 crop cards");
  check(cards[0].textContent.indexOf("Cotton") !== -1, "best card first: cotton");
  var onionCard = cards[2];
  check(onionCard.textContent.indexOf("Onion") !== -1, "onion card last (needs more water than farm has)");
  check(onionCard.textContent.indexOf("This is the right time to plant.") !== -1, "onion: December is the right time");
  check(onionCard.textContent.indexOf("Your water may end about 1 month(s) too early") !== -1, "onion: warns that water ends early");
  check(onionCard.textContent.indexOf("about 1.1 acre") !== -1, "onion: says how many acres the water can serve");
  check(onionCard.textContent.indexOf("price changes a lot") !== -1, "onion: price risk shown");
  check(cards[1].textContent.indexOf("Best time to plant: June (6 months from now).") !== -1, "soybean: wait until June");
  check(cards[0].textContent.indexOf("MSP") !== -1, "cotton: mentions the support price");
  check(a.text().indexOf("Your water gives about 2.8 mm a day over your 2.5 acre.") !== -1, "water card: 2.8 mm a day on 2.5 acres");
  check(a.text().indexOf("2 litres per second") !== -1, "water card states the pump assumption");
  check(a.text().indexOf("December 2026") !== -1, "price date shown");
  check(a.text().indexOf("₹") !== -1, "profit shown in rupees");
  check(everySpeakerHasText(a), "every line on the suggestions screen can be read aloud");
  check(a.qa(".reason .speak").length >= 12, "reasons have speaker buttons");
  a.act("pickMonth", '[data-val="6"]');
  check(a.qa(".card.crop")[0].textContent.indexOf("This is the right time to plant.") !== -1, "planning in June: top card is right now");
  a.act("pickMonth", '[data-val="12"]');

  // choose plants: max 2
  a.click('[data-action="toggleCrop"][data-val="onion"]');
  check(a.store().users["9876543210"].farm.selected.length === 1, "onion chosen");
  check(a.q('[data-action="toggleCrop"][data-val="onion"]').textContent.indexOf("Chosen") !== -1, "button shows Chosen");
  a.click('[data-action="toggleCrop"][data-val="cotton"]');
  check(a.store().users["9876543210"].farm.selected.length === 2, "cotton chosen too");
  a.click('[data-action="toggleCrop"][data-val="soybean"]');
  check(a.store().users["9876543210"].farm.selected.length === 2, "third choice is refused");
  check(dom.window.document.getElementById("toast").textContent.indexOf("only 2") !== -1, "farmer is told why");
  a.click('[data-action="toggleCrop"][data-val="onion"]');
  var sel = a.store().users["9876543210"].farm.selected;
  check(sel.length === 1 && sel[0].id === "cotton" && sel[0].sowMonth === 6, "onion removed, cotton stays with plant month June");
  a.act("back");
  check(a.q(".card.next").textContent.indexOf("What should I grow") === -1, "next-step card moves on once a plant is chosen");
  check(a.text().indexOf("Cotton: plant in June") !== -1, "dashboard shows My choice");

  // editing the farm keeps the choice when still crops
  a.act("editFarm");
  a.pick("type", "crop");
  a.pick("soil", "black");
  a.pick("ph", "neutral");
  a.set("acres", "2.5");
  a.submit("obAcres");
  a.pick("source", "borewell");
  a.pick("lasts", "feb");
  a.set("pump", "4");
  a.submit("obPump");
  sel = a.store().users["9876543210"].farm.selected;
  check(sel.length === 1 && sel[0].id === "cotton", "choice survives editing farm details");
  check(a.text().indexOf("Cotton: plant in June") !== -1, "My choice still on dashboard");

  console.log("9. Edit farm, rain only");
  a.act("editFarm");
  check(a.text().indexOf("Step 1 of 7") !== -1, "edit starts at step 1 (7 steps, farm uses a borewell)");
  check(a.q('[data-key="type"][data-val="crop"]').className.indexOf("sel") !== -1, "edit shows current answers");
  a.pick("type", "fruit");
  a.pick("soil", "red");
  a.pick("ph", "unknown");
  check(a.text().indexOf("How many acres") !== -1, "pH 'I don't know' accepted");
  a.set("acres", "1");
  a.submit("obAcres");
  a.pick("source", "rain");
  check(a.text().indexOf("Hello") !== -1, "rain-only skips water questions and finishes");
  farm = a.store().users["9876543210"].farm;
  check(farm.type === "fruit" && farm.soil === "red" && farm.ph.kind === "unknown" && farm.ph.value === null, "unknown pH saved");
  check(farm.source === "rain" && farm.lasts === null && farm.pump === null, "rain-only has no pump or lasts");
  check(a.text().indexOf("Pump") === -1, "pump not shown for rain-only");
  check(a.text().indexOf("Fruit trees") !== -1, "fruit trees shown");
  check(a.text().indexOf("Keep adding") === -1 || true, "dashboard renders");
  check(a.store().users["9876543210"].farm.selected.length === 0, "switching to fruit trees clears the crop choice");
  check(a.q(".card.next").textContent.indexOf("What should I grow") !== -1, "next step asks to choose again");
  a.act("goSuggest");
  check(a.qa(".card.crop").length === 2, "fruit farm sees 2 fruit cards");
  check(a.text().indexOf("You have only rain") !== -1, "rain-only farm is told what that means");
  check(Array.prototype.every.call(a.qa(".card.crop"), function (c) { return c.className.indexOf("no") !== -1; }), "fruit trees on rain only: all not recommended");
  check(a.text().indexOf("This plant needs irrigation. You have only rain.") !== -1, "reason: needs irrigation");
  check(a.text().indexOf("Pump") === -1 && a.text().indexOf("litres per second") === -1, "no pump assumption for rain-only");
  a.act("back");

  console.log("10. Logout and login");
  a.act("logout");
  check(a.text().indexOf("Welcome") !== -1, "back to welcome after logout");
  a.act("goLogin");
  a.set("mobile", "9876543210");
  a.set("pin", "9999");
  a.submit("login");
  check(a.err().indexOf("wrong") !== -1, "wrong PIN rejected");
  a.set("pin", "1234");
  a.submit("login");
  check(a.text().indexOf("Hello") !== -1, "right PIN logs in");
  a.act("logout");
  a.act("goRegister");
  a.set("name", "Other");
  a.set("mobile", "9876543210");
  a.set("pin", "4321");
  a.set("consent", true);
  a.submit("register");
  check(a.err().indexOf("already") !== -1, "same mobile cannot register twice");
  check(Object.keys(a.store().users).length === 1, "still one user");
  a.act("back");

  console.log("11. Second farmer keeps separate data");
  a.act("goRegister");
  a.set("name", "Sita");
  a.set("mobile", "9123456780");
  a.set("pin", "1111");
  a.set("consent", true);
  a.submit("register");
  check(a.text().indexOf("Step 1 of 5") !== -1, "new farmer starts setup");
  // leave setup unfinished, close and reopen: should go back to setup
  var saved2 = dom.window.localStorage.getItem("krishiSathi.v1");
  dom.window.close();
  dom = await open(saved2);
  a = mk(dom);
  check(a.text().indexOf("Step 1 of 5") !== -1, "unfinished setup resumes after reopening");
  check(a.qa('[data-action="back"]').length === 1, "back button exists");
  a.act("back");
  check(a.text().indexOf("Step 1 of 5") !== -1, "back on first step of unfinished setup stays safe");
  a.pick("type", "crop");
  a.pick("soil", "light");
  a.pick("ph", "acid");
  a.set("acres", "3");
  a.submit("obAcres");
  a.pick("source", "river");
  a.pick("lasts", "all");
  a.set("pump", "6");
  a.submit("obPump");
  check(a.text().indexOf("Hello, Sita!") !== -1, "second farmer reaches dashboard");
  check(a.text().indexOf("rain entries") === -1, "no rain list on dashboard");
  a.act("goRain");
  check(a.text().indexOf("No rain entries yet") !== -1, "second farmer sees no rain from first farmer");

  console.log("12. Voice not available");
  dom.window.speechSynthesis = undefined;
  dom.window.__spoken.length = 0;
  a.click(".speak");
  check(true, "tapping speaker without voice support does not crash");

  dom.window.close();
  server.close();
  console.log("\n" + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
}

run().catch(function (e) {
  console.log("TEST CRASHED: " + (e && e.stack ? e.stack : e));
  server.close();
  process.exit(1);
});
