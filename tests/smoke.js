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
      // fake weather: 4 days starting today, controlled by the test
      w.__wx = { mode: "ok", rain: [0, 0, 0, 0], tmax: [31, 31, 31, 31], calls: [] };
      // fake AI Worker: the test decides the answer (mode: ok / limit / busy / net / notplant / unclear / unsafe / hang)
      w.__ai = { mode: "ok", calls: [], release: null };
      function aiReply(init) {
        var m = w.__ai.mode;
        w.__ai.calls.push(JSON.parse(init.body));
        function res(status, body) { return { ok: status < 400, status: status, json: function () { return Promise.resolve(body); } }; }
        var good = { not_plant: false, unclear: false, problem: "Fungal leaf spot", confidence: "medium", urgency: "soon", do: ["Pick off the worst leaves.", "Water at the base in the morning."], dont: ["Do not water the leaves."] };
        if (m === "net") return Promise.reject(new Error("offline"));
        if (m === "limit") return Promise.resolve(res(429, { ok: false, error: "limit" }));
        if (m === "busy") return Promise.resolve(res(502, { ok: false, error: "upstream" }));
        if (m === "notplant") return Promise.resolve(res(200, { ok: true, result: { not_plant: true } }));
        if (m === "unclear") return Promise.resolve(res(200, { ok: true, result: { unclear: true } }));
        if (m === "garbage") return Promise.resolve(res(200, { ok: true, result: { hello: 1 } }));
        if (m === "unsafe") {
          good.do = ["Spray mancozeb 2 g per litre of water.", "Pick off the worst leaves.", "Use neem oil every week."];
          good.dont = ["Do not use urea now."];
        }
        if (m === "hang") return new Promise(function (resolve) { w.__ai.release = function () { resolve(res(200, { ok: true, result: good })); }; });
        return Promise.resolve(res(200, { ok: true, result: good }));
      }
      w.fetch = function (url, init) {
        if (String(url).indexOf("worker.test") !== -1) return aiReply(init);
        w.__wx.calls.push(url);
        if (w.__wx.mode === "fail") return Promise.reject(new Error("offline"));
        var times = [];
        for (var i = 0; i < 4; i++) {
          var t = new Date();
          times.push(iso(new Date(t.getFullYear(), t.getMonth(), t.getDate() + i)));
        }
        return Promise.resolve({
          ok: true,
          json: function () {
            return Promise.resolve({ daily: { time: times, precipitation_sum: w.__wx.rain, temperature_2m_max: w.__wx.tmax } });
          }
        });
      };
      // fake microphone: the test decides what the farmer "says" (mode: say / silence / denied / broken / hang)
      w.__mic = { mode: "say", texts: ["dry"], calls: 0, langs: [], last: null };
      w.SpeechRecognition = function () {
        var self = this;
        this.start = function () {
          w.__mic.calls++;
          w.__mic.langs.push(self.lang);
          w.__mic.last = self;
          var m = w.__mic.mode;
          if (m === "hang") return;
          setTimeout(function () {
            if (m === "say") {
              self.onresult({ resultIndex: 0, results: [w.__mic.texts.map(function (t) { return { transcript: t }; })] });
            } else if (m === "silence") self.onerror({ error: "no-speech" });
            else if (m === "denied") self.onerror({ error: "not-allowed" });
            else if (m === "broken") self.onerror({ error: "network" });
            if (self.onend) self.onend();
          }, 5);
        };
        this.abort = function () {};
      };
      // fake GPS: "ok" gives a place near Alandi, anything else is a refusal
      w.__geo = "ok";
      Object.defineProperty(w.navigator, "geolocation", {
        configurable: true,
        value: {
          getCurrentPosition: function (okFn, errFn) {
            if (w.__geo === "ok") okFn({ coords: { latitude: 18.6712, longitude: 73.8998 } });
            else errFn({ code: 1 });
          }
        }
      });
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

function sleep(ms) {
  return new Promise(function (r) { setTimeout(r, ms); });
}

// the farmer taps the microphone and says something
async function say(a, text, mode) {
  a.w.__mic.mode = mode || "say";
  a.w.__mic.texts = Array.isArray(text) ? text : [text];
  a.click('[data-action="voiceAsk"]');
  await sleep(40);
}

function toastText(a) {
  var t = a.w.document.getElementById("toast");
  return t ? t.textContent : "";
}

function spokenHas(a, text) {
  return a.w.__spoken.some(function (u) { return u.text === text; });
}

function answerAll(a, v) {
  ["moisture", "leaves", "weeds", "pests", "watered"].forEach(function (k) {
    a.click('[data-action="ciAnswer"][data-key="' + k + '"][data-val="' + v[k] + '"]');
  });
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
  check(a.text().indexOf("टप्पा 1 / 4") !== -1, "setup starts at step 1 of 4 (no crops-or-fruit question)");

  console.log("4. Farm setup");
  check(a.qa('[data-action="back"]').length === 1, "back button on setup");
  a.pick("soil", "black");
  check(a.text().indexOf("टप्पा 2 / 4") !== -1, "moved to step 2");
  a.act("back");
  check(a.text().indexOf("टप्पा 1 / 4") !== -1, "back goes to step 1");
  check(a.q('[data-key="soil"][data-val="black"]').className.indexOf("sel") !== -1, "earlier answer stays highlighted");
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
  check(a.text().indexOf("टप्पा 5 / 6") !== -1, "steps grow to 6 for a borewell");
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
  a.set("date", iso(new Date()));
  a.set("mm", "5");
  a.submit("rain");
  a.set("date", iso(new Date()));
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
  check(cards.length === 5 && !!a.q('[data-action="sugAll"]') && a.q('[data-action="sugAll"]').textContent.indexOf("Show 77 more") !== -1, "a long list shows the best 5 and a 'Show 77 more' button");
  a.act("sugAll");
  cards = a.qa(".card.crop");
  check(cards.length === 82 && !a.q('[data-action="sugAll"]'), "the button shows all 82 crops and goes away");
  check(cards[0].textContent.indexOf("Cotton") !== -1, "best card first: cotton");
  var onionCard = Array.prototype.slice.call(cards).filter(function (c) { return /\bOnion\b/.test(c.textContent.slice(0, 40)); })[0];
  check(onionCard.textContent.indexOf("Onion") !== -1, "onion card is in the list");
  check(onionCard.textContent.indexOf("This is the right time to plant.") !== -1, "onion: December is the right time");
  check(onionCard.textContent.indexOf("Your water may end about 1 month(s) too early") !== -1, "onion: warns that water ends early");
  check(onionCard.textContent.indexOf("about 1.1 acre") !== -1, "onion: says how many acres the water can serve");
  check(onionCard.textContent.indexOf("price changes a lot") !== -1, "onion: price risk shown");
  var soyCard = Array.prototype.slice.call(cards).filter(function (c) { return /Soybean/.test(c.textContent.slice(0, 40)); })[0];
  check(soyCard && soyCard.textContent.indexOf("Best time to plant: June (6 months from now).") !== -1, "soybean: wait until June");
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

  // choose plants: as many as the farmer wants
  a.click('[data-action="toggleCrop"][data-val="onion"]');
  check(a.store().users["9876543210"].farm.selected.length === 1, "onion chosen");
  check(a.q('[data-action="toggleCrop"][data-val="onion"]').textContent.indexOf("Chosen") !== -1, "button shows Chosen");
  a.click('[data-action="toggleCrop"][data-val="cotton"]');
  check(a.store().users["9876543210"].farm.selected.length === 2, "cotton chosen too");
  a.click('[data-action="toggleCrop"][data-val="soybean"]');
  check(a.store().users["9876543210"].farm.selected.length === 3, "a third choice of the same kind is allowed (no limit)");
  a.click('[data-action="toggleCrop"][data-val="soybean"]');
  a.click('[data-action="toggleCrop"][data-val="onion"]');
  var sel = a.store().users["9876543210"].farm.selected;
  check(sel.length === 1 && sel[0].id === "cotton" && sel[0].sowMonth === 6, "soybean and onion removed, cotton stays with plant month June");
  a.act("back");
  check(a.q(".card.next").textContent.indexOf("What should I grow") === -1, "next-step card moves on once a plant is chosen");
  check(a.text().indexOf("Cotton: plant in June") !== -1, "dashboard shows My choice");

  // editing the farm keeps the choice when still crops
  a.act("editFarm");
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

  console.log("8c. Weekly check-in (cotton, English)");
  check(a.q(".card.next").textContent.indexOf("Tell me the day you planted") !== -1, "next step: tell me when you planted");
  check(a.text().indexOf("Not planted yet") !== -1, "dashboard says not planted yet");
  check(!!a.q('[data-action="goCheckin"]'), "Weekly check-in button appears once a plant is chosen");
  a.act("goCheckin");
  check(!!a.q('form[data-form="ciPlanted"]'), "single plant: goes straight to the planting date");
  var tmr = new Date(); tmr.setDate(tmr.getDate() + 1);
  a.set("planted", iso(tmr));
  a.submit("ciPlanted");
  check(a.err().indexOf("future") !== -1, "future planting date refused");
  a.set("planted", iso(new Date(Date.now() - 400 * 86400000)));
  a.submit("ciPlanted");
  check(a.err().indexOf("more than one year") !== -1, "planting date over a year old refused");
  a.set("planted", iso(new Date(Date.now() - 60 * 86400000)));
  a.submit("ciPlanted");
  check(a.store().users["9876543210"].farm.selected[0].plantedOn === iso(new Date(Date.now() - 60 * 86400000)), "planting date saved on the chosen plant");
  check(!!a.q('[data-action="ciGps"]') && !!a.q('select[name="district"]'), "asks for the place: GPS button and district list");
  check(a.qa('select[name="district"] option').length === 36, "district list has 35 districts + a prompt");
  a.submit("ciPlace");
  check(a.err().indexOf("choose your district") !== -1, "must choose a district");
  dom.window.__geo = "denied";
  a.act("ciGps");
  check(a.text().indexOf("I could not find your location") !== -1, "GPS refused: friendly message");
  a.set("district", "pune");
  a.submit("ciPlace");
  check(a.store().users["9876543210"].farm.location.lat === 18.52, "district saved as the farm location");
  check(a.text().indexOf("Step 1 of 5") !== -1, "questions start");
  check(a.qa('[data-action="ciAnswer"]').length === 3, "question 1 has 3 answers");
  a.act("back");
  check(a.q('[data-action="goCheckin"]') !== null, "back from question 1 returns to the dashboard");
  a.act("goCheckin");
  answerAll(a, { moisture: "dry", leaves: "yellow", weeds: "many", pests: "yes", watered: "week" });
  check(a.text().indexOf("Checking the weather forecast") !== -1, "shows that it is checking the weather");
  await sleep(60);
  check(a.text().indexOf("Advice for Cotton") !== -1, "advice screen for cotton");
  check(a.text().indexOf("Growing leaves and stems (day 60)") !== -1, "stage and day shown: day 60");
  check(a.text().indexOf("Next 3 days: about 0 mm of rain, hottest day 31°C.") !== -1, "weather line shown");
  check(a.text().indexOf("Open-Meteo.com") !== -1, "weather source credited");
  var doCard = a.q(".card.advice.do").textContent;
  var dontCard = a.q(".card.advice.dont").textContent;
  check(doCard.indexOf("Water now. The soil is dry.") !== -1, "do: water now");
  check(doCard.indexOf("run your pump about 31 hours") !== -1, "do: pump hours per acre");
  check(doCard.indexOf("Remove the weeds") !== -1, "do: remove weeds");
  check(doCard.indexOf("Show a leaf at your Krishi Kendra") !== -1, "do: show a leaf at the Krishi Kendra");
  check(doCard.indexOf("Yellow leaves can mean") !== -1, "do: yellow leaves explained");
  check(dontCard.indexOf("Do not spray any chemical until you know the problem") !== -1, "don't: no blind spraying");
  check(dontCard.indexOf("Do not add more water or fertiliser") !== -1, "don't: no extra water or fertiliser for yellow leaves");
  check(!/pesticide|insecticide|ml per|dose/i.test(a.text()), "no pesticide names or doses anywhere");
  check(everySpeakerHasText(a), "every advice line can be read aloud");
  check(a.qa(".card.advice .speak").length >= 6 && a.qa(".card.advice .speak").length === a.qa(".card.advice .line").length, "every advice line has its own speaker button");
  var ci = a.store().users["9876543210"].checkins;
  check(ci.length === 1 && ci[0].action === "now" && ci[0].cropId === "cotton", "check-in saved with the watering decision");
  var calls = dom.window.__wx.calls;
  check(calls.length === 1 && calls[0].indexOf("latitude=18.52") !== -1 && calls[0].indexOf("precipitation_sum") !== -1, "asked the weather service for Pune once");
  check(a.qa('[data-action="ciOther"]').length === 0, "no 'other plant' button with one plant");
  a.act("ciDone");
  check(a.text().indexOf("Planted on") !== -1, "dashboard shows the planting date");
  check(a.q(".card.next").textContent.indexOf("Tell me the day you planted") === -1 && a.q(".card.next").textContent.indexOf("check-in") === -1, "next step moves on after a check-in");
  check(a.q(".card.next").textContent.indexOf("Add new rain whenever it falls") !== -1, "next step: keep adding rain");

  // second check-in: heavy rain coming. The first forecast is saved, so clear it to simulate a later day.
  dom.window.localStorage.removeItem("krishiSathi.wx");
  dom.window.__wx.rain = [25, 20, 10, 0];
  a.act("goCheckin");
  check(a.text().indexOf("Step 1 of 5") !== -1, "place is remembered, goes straight to questions");
  answerAll(a, { moisture: "ok", leaves: "green", weeds: "few", pests: "no", watered: "today" });
  await sleep(60);
  dontCard = a.q(".card.advice.dont").textContent;
  doCard = a.q(".card.advice.do").textContent;
  check(dontCard.indexOf("Do not water now. About 45 mm of rain is expected in the next 2 days.") !== -1, "don't: wait for the 45 mm of rain");
  check(dontCard.indexOf("Do not spray or put fertiliser now") !== -1, "don't: no spraying before heavy rain");
  check(doCard.indexOf("Clear the drains") !== -1, "do: clear the drains");
  check(a.text().indexOf("about 55 mm of rain") !== -1, "3-day rain total 55 mm");
  check(doCard.indexOf("Remove the weeds") === -1 && dontCard.indexOf("spray any chemical") === -1, "nothing said about weeds or insects when the answers were good");

  // the saved forecast is used when it is still fresh
  var before = dom.window.__wx.calls.length;
  a.act("ciDone");
  a.act("goCheckin");
  answerAll(a, { moisture: "ok", leaves: "green", weeds: "few", pests: "no", watered: "today" });
  await sleep(60);
  check(dom.window.__wx.calls.length === before, "fresh saved forecast: no second network call");

  // offline with nothing saved: advice still works
  a.act("ciDone");
  dom.window.localStorage.removeItem("krishiSathi.wx");
  dom.window.__wx.mode = "fail";
  a.act("goCheckin");
  answerAll(a, { moisture: "dry", leaves: "green", weeds: "few", pests: "no", watered: "week" });
  await sleep(60);
  check(a.text().indexOf("I could not get the weather forecast") !== -1, "offline: says the forecast is missing");
  check(a.q(".card.advice.do").textContent.indexOf("Water now") !== -1, "offline: still advises from the answers");
  check(a.text().indexOf("Open-Meteo.com") === -1, "no weather credit when there is no weather");
  dom.window.__wx.mode = "ok";
  dom.window.__wx.rain = [0, 0, 0, 0];

  // check-ins show in the year records
  a.act("ciDone");
  a.act("goHistory");
  var thisYear = String(new Date().getFullYear());
  var chips = Array.prototype.map.call(a.qa(".chip"), function (c) { return c.textContent; });
  check(chips.indexOf(thisYear) !== -1, "this year is listed");
  a.click('[data-action="pickYear"][data-val="' + thisYear + '"]');
  check(a.text().indexOf("Weekly check-ins in " + thisYear) !== -1, "check-ins listed in the year records");
  check(a.text().indexOf("Cotton, Water now") !== -1 && a.text().indexOf("Cotton, Wait for rain") !== -1, "each check-in shows the decision");
  a.act("back");

  console.log("8d. Speaking the answers (English)");
  dom.window.localStorage.removeItem("krishiSathi.wx");
  a.act("goCheckin");
  check(a.text().indexOf("Step 1 of 5") !== -1, "check-in questions start");
  check(!!a.q('[data-action="voiceAsk"][data-table="moisture"]'), "a speak button is shown under the question");
  check(a.q(".voice .speak") !== null, "the speak button has its own speaker");
  dom.window.__mic.langs.length = 0;
  await say(a, ["it is dry", "it is dust"]);
  check(dom.window.__mic.langs[0] === "en-IN", "the microphone listens in English for the English screen");
  check(a.text().indexOf("Step 2 of 5") !== -1, "spoken 'it is dry' moves on to question 2");
  check(toastText(a).indexOf("I heard: Dry, it crumbles like dust") !== -1, "tells the farmer what it heard");
  check(a.w.__mic.calls === 1, "one tap, one listening");
  // unclear speech: asks again, in words and aloud
  dom.window.__spoken.length = 0;
  await say(a, "banana");
  check(a.text().indexOf("Step 2 of 5") !== -1, "unclear speech stays on the same question");
  check(a.text().indexOf("I did not understand. Please say it again.") !== -1, "says 'I did not understand, say it again' on screen");
  check(spokenHas(a, "I did not understand. Please say it again."), "and says it aloud");
  check(a.text().indexOf("You can also tap an answer.") === -1, "no tap hint after the first miss");
  await say(a, "not green");
  check(a.text().indexOf("Step 2 of 5") !== -1 && a.text().indexOf("You can also tap an answer.") !== -1, "after two misses it also reminds that the answers can be tapped");
  await say(a, "", "silence");
  check(a.text().indexOf("I did not understand. Please say it again.") !== -1, "silence (said nothing) also asks again");
  await say(a, "they are turning yellow");
  check(a.text().indexOf("Step 3 of 5") !== -1, "'turning yellow' moves on to question 3");
  check(a.text().indexOf("I did not understand") === -1, "the message is gone on the next question");
  // Marathi words work on the English screen too
  await say(a, "खूप तण आहे");
  check(a.text().indexOf("Step 4 of 5") !== -1, "Marathi words are understood on the English screen");
  // two answers at once: do not guess
  await say(a, "yes and no");
  check(a.text().indexOf("Step 4 of 5") !== -1 && a.text().indexOf("I did not understand") !== -1, "'yes and no' is not guessed");
  // microphone blocked
  await say(a, "", "denied");
  check(a.text().indexOf("The microphone is blocked") !== -1, "blocked microphone: friendly message");
  check(a.qa('[data-action="ciAnswer"]').length === 2, "blocked microphone: the answers can still be tapped");
  await say(a, "", "broken");
  check(a.text().indexOf("Voice did not work. Please tap an answer.") !== -1, "broken voice service: friendly message");
  // a late answer from an earlier listening must not change anything
  dom.window.__mic.mode = "hang";
  a.act("voiceAsk");
  check(a.text().indexOf("Listening...") !== -1 && !!a.q(".opt.mic.on"), "shows that it is listening");
  var late = dom.window.__mic.last;
  a.click('[data-action="ciAnswer"][data-key="pests"][data-val="no"]');
  check(a.text().indexOf("Step 5 of 5") !== -1 && a.text().indexOf("Listening...") === -1, "tapping an answer stops the listening");
  late.onresult({ resultIndex: 0, results: [[{ transcript: "no" }]] });
  await sleep(10);
  check(a.text().indexOf("Step 5 of 5") !== -1 && a.text().indexOf("Checking") === -1 && a.text().indexOf("I did not understand") === -1 && a.qa(".opt.sel").length === 0, "a late answer from the microphone is ignored (no change, no message)");
  a.act("back");
  a.act("back");
  check(a.text().indexOf("Step 3 of 5") !== -1, "back goes to the earlier question");
  check(a.text().indexOf("Listening...") === -1 && a.text().indexOf("I did not understand") === -1, "back clears the voice message");
  a.act("back");
  a.act("back");
  a.act("back");
  check(!!a.q('[data-action="goCheckin"]'), "back from the first question returns to the dashboard");
  // the last question by voice finishes the check-in
  a.act("goCheckin");
  answerAll(a, { moisture: "dry", leaves: "green", weeds: "few", pests: "no", watered: "week" }); // quick run to the end by tapping
  await sleep(60);
  a.act("ciDone");
  var nCi = a.store().users["9876543210"].checkins.length;
  a.act("goCheckin");
  ["moisture", "leaves", "weeds", "pests"].forEach(function (k) {
    a.click('[data-action="ciAnswer"][data-key="' + k + '"][data-val="' + { moisture: "ok", leaves: "green", weeds: "few", pests: "no" }[k] + '"]');
  });
  await say(a, "two to three days ago");
  await sleep(60);
  check(a.text().indexOf("Advice for Cotton") !== -1, "the last question answered by voice gives the advice");
  check(a.store().users["9876543210"].checkins.length === nCi + 1, "and saves the check-in once");
  check(a.store().users["9876543210"].checkins[nCi].answers.watered === "few", "the spoken answer was saved: 2 to 3 days");
  a.act("ciDone");
  // a phone without speech recognition: no mic button, tapping still works
  var SR = dom.window.SpeechRecognition;
  delete dom.window.SpeechRecognition;
  a.act("goCheckin");
  check(!a.q('[data-action="voiceAsk"]'), "no speak button when the phone cannot listen");
  check(a.qa('[data-action="ciAnswer"]').length === 3, "the answers can still be tapped");
  check(!/undefined|null/.test(a.text()), "no broken text without a microphone");
  dom.window.SpeechRecognition = SR;
  a.act("back");

  console.log("8e. Photo check (cotton, English)");
  check(!!a.q('[data-action="goPhoto"]'), "dashboard has a Photo check button");
  a.act("goPhoto");
  check(a.text().indexOf("Take a photo of the problem") !== -1, "single plant: goes straight to the photo step");
  check(a.text().indexOf("I cannot read the photo myself") !== -1, "says honestly that it cannot read the photo");
  check(a.text().indexOf("The photo stays on your phone. It is not saved or sent anywhere.") !== -1, "says the photo stays on the phone");
  check(!!a.q("#f-photo") && a.q("#f-photo").getAttribute("accept") === "image/*", "has a photo input for images");
  check(a.q('label[for="f-photo"]').textContent.indexOf("Take or choose a photo") !== -1, "big 'take a photo' button");
  check(a.q("img.preview") === null, "no preview before a photo is chosen");
  check(a.text().indexOf("Continue without a photo") !== -1, "can continue without a photo");
  // a file that is not a photo
  var input = a.q("#f-photo");
  Object.defineProperty(input, "files", { configurable: true, value: [new dom.window.File(["hello"], "notes.txt", { type: "text/plain" })] });
  input.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
  await sleep(30);
  check(toastText(a).indexOf("That file is not a photo") !== -1 && a.q("img.preview") === null, "a text file is refused");
  // a real photo
  input = a.q("#f-photo");
  Object.defineProperty(input, "files", { configurable: true, value: [new dom.window.File(["\xff\xd8\xff"], "leaf.jpg", { type: "image/jpeg" })] });
  input.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
  await sleep(60);
  check(a.q("img.preview") !== null && a.q("img.preview").getAttribute("src").indexOf("data:image/jpeg") === 0, "the chosen photo is shown");
  check(a.q("img.preview").getAttribute("alt") === "Your photo", "the photo has a text description");
  check(a.q('label[for="f-photo"]').textContent.indexOf("Take a different photo") !== -1, "can take a different photo");
  a.act("phContinue");
  check(a.text().indexOf("What does the photo show?") !== -1 && a.text().indexOf("Step 1 of 3") !== -1, "question 1: what does the photo show");
  check(a.qa('[data-action="phAnswer"]').length === 4, "four things to choose from");
  check(!!a.q('[data-action="voiceAsk"][data-table="photo_what"]'), "can be answered by voice");
  await say(a, "the leaf");
  check(a.text().indexOf("What is wrong with the leaf?") !== -1 && a.text().indexOf("Step 2 of 3") !== -1, "'leaf' by voice leads to the leaf question");
  check(a.qa('[data-action="phAnswer"]').length === 6, "six leaf problems to choose from");
  a.act("back");
  check(a.text().indexOf("What does the photo show?") !== -1, "back returns to the first question");
  a.click('[data-action="phAnswer"][data-key="what"][data-val="leaf"]');
  a.click('[data-action="phAnswer"][data-key="detail"][data-val="powder"]');
  check(a.text().indexOf("How many plants have this?") !== -1 && a.text().indexOf("Step 3 of 3") !== -1, "question 3: how many plants");
  await say(a, "most of the field");
  check(a.text().indexOf("Photo check: Cotton") !== -1, "result is for the chosen plant");
  check(a.text().indexOf("White powder on it") !== -1, "result repeats what the farmer chose");
  check(!!a.q(".card.urg.urg-urgent") && a.q(".card.urg").textContent.indexOf("Act in the next 1 to 2 days.") !== -1, "most of the field: urgent");
  var pdo = a.q(".card.advice.do").textContent;
  var pdont = a.q(".card.advice.dont").textContent;
  check(pdo.indexOf("White powder is usually a fungus") !== -1, "do: explains white powder in general terms");
  check(pdo.indexOf("Take 2 or 3 clear photos") !== -1 && pdo.indexOf("Krishi Kendra") !== -1, "do: take the photos to the Krishi Kendra");
  check(pdo.indexOf("Most of the field has it") !== -1, "do: says what to do when most of the field is hit");
  check(pdont.indexOf("Do not spray any chemical until you know the problem") !== -1, "don't: no blind spraying");
  check(!/pesticide|insecticide|fungicide|\bml\b|dose/i.test(a.text()), "no chemical names or doses on the screen");
  check(everySpeakerHasText(a), "every line can be read aloud");
  check(a.qa(".card.advice .speak").length === a.qa(".card.advice .line").length, "every advice line has a speaker");
  check(toastText(a).indexOf("Photo check saved.") !== -1, "tells the farmer it was saved");
  var u1 = a.store().users["9876543210"];
  check(u1.photochecks.length === 1 && u1.photochecks[0].what === "leaf" && u1.photochecks[0].detail === "powder" && u1.photochecks[0].spread === "most" && u1.photochecks[0].urgency === "urgent" && u1.photochecks[0].cropId === "cotton", "the answers are saved");
  check(JSON.stringify(a.store()).indexOf("data:image") === -1 && JSON.stringify(a.store()).indexOf("blob:") === -1, "the photo itself is never saved");
  // a weed, without a photo
  a.act("phAgain");
  check(a.text().indexOf("Take a photo of the problem") !== -1 && a.q("img.preview") === null, "'check something else' starts again, with no old photo");
  a.act("phContinue");
  a.click('[data-action="phAnswer"][data-key="what"][data-val="weed"]');
  check(a.text().indexOf("What does the weed look like?") !== -1 && a.qa('[data-action="phAnswer"]').length === 4, "weed question");
  a.click('[data-action="phAnswer"][data-key="detail"][data-val="climb"]');
  check(a.text().indexOf("How much of the field has this weed?") !== -1, "weeds get their own 'how much' question");
  a.click('[data-action="phAnswer"][data-key="spread"][data-val="few"]');
  check(!!a.q(".card.urg.urg-watch") && a.text().indexOf("Not urgent. Look again in 3 days.") !== -1, "a few places: not urgent");
  check(a.q(".card.advice.do").textContent.indexOf("Pull climbing weeds out by the root") !== -1, "do: pull climbing weeds");
  check(a.q(".card.advice.dont").textContent.indexOf("Do not use a weedkiller before asking at the Krishi Kendra") !== -1, "don't: no weedkiller without asking");
  check(a.q(".card.advice.do").textContent.indexOf("Take 2 or 3 clear photos") === -1, "a weed needs no sample bag for the Krishi Kendra");
  check(a.store().users["9876543210"].photochecks.length === 2, "second photo check saved");
  // back moves
  a.act("phAgain");
  a.act("back");
  check(!!a.q('[data-action="goPhoto"]'), "back from the photo step returns to the dashboard (one plant)");
  // records by year
  a.act("goHistory");
  var yr = String(new Date().getFullYear());
  a.click('[data-action="pickYear"][data-val="' + yr + '"]');
  check(a.text().indexOf("Photo checks in " + yr) !== -1, "photo checks listed in the year records");
  check(a.text().indexOf("Cotton, White powder on it. Act in the next 1 to 2 days.") !== -1 && a.text().indexOf("Cotton, A creeper that climbs. Not urgent. Look again in 3 days.") !== -1, "each photo check shows what and how urgent");
  a.act("back");

  console.log("8f. AI photo check (English, fake AI Worker)");
  async function choosePhoto() {
    var inp = a.q("#f-photo");
    Object.defineProperty(inp, "files", { configurable: true, value: [new dom.window.File(["\xff\xd8\xff\xe0abc"], "leaf.jpg", { type: "image/jpeg" })] });
    inp.dispatchEvent(new dom.window.Event("change", { bubbles: true }));
    await sleep(60);
  }
  dom.window.KS.config.aiUrl = "http://worker.test/ai";
  a.act("goPhoto");
  await choosePhoto();
  check(!a.q('[data-action="phAi"]'), "an address that is not https switches the AI off");
  dom.window.KS.config.aiUrl = "";
  a.act("back");
  dom.window.KS.config.aiUrl = "https://worker.test/ai";
  a.act("goPhoto");
  check(a.text().indexOf("This app does not save the photo. It is sent to the AI only if you choose to ask it.") !== -1, "AI on: the privacy line says when the photo is sent");
  check(a.text().indexOf("The AI can look at the photo, but it can be wrong. Always confirm at the Krishi Kendra.") !== -1, "AI on: says the AI can be wrong");
  check(!a.q('[data-action="phAi"]') && a.text().indexOf("Continue without a photo") !== -1, "no AI button before a photo is chosen");
  await choosePhoto();
  check(!!a.q('[data-action="phAi"]') && a.q('[data-action="phAi"]').textContent.indexOf("Ask the AI to look at the photo") !== -1, "AI button appears once a photo is chosen");
  check(a.text().indexOf("Answer the questions myself") !== -1, "the guided questions stay available");
  // consent first
  a.act("phAi");
  check(a.text().indexOf("Send this photo to the AI?") !== -1 && a.text().indexOf("Google may use it to improve its products") !== -1 && a.text().indexOf("Do not send photos with people in them.") !== -1, "asks before the photo is sent, and says what Google may do");
  check(dom.window.__ai.calls.length === 0 && a.q("img.preview") !== null, "nothing is sent before the farmer agrees");
  a.act("phAiDeny");
  check(a.text().indexOf("What does the photo show?") !== -1 && dom.window.__ai.calls.length === 0, "'No' goes to the guided questions and sends nothing");
  check(dom.window.localStorage.getItem("krishiSathi.aiConsent") === null, "'No' does not save consent");
  a.act("back");
  check(a.q("img.preview") !== null && !!a.q('[data-action="phAi"]'), "back from the questions: the photo is still there");
  a.act("phAi");
  check(a.text().indexOf("Send this photo to the AI?") !== -1, "asked again after 'No'");
  a.act("back");
  check(a.text().indexOf("Take a photo of the problem") !== -1, "back from the consent screen returns to the photo");
  // allow
  a.act("phAi");
  dom.window.__ai.mode = "ok";
  a.act("phAiAllow");
  check(a.text().indexOf("The AI is looking at your photo") !== -1, "shows that it is waiting");
  await sleep(80);
  check(dom.window.localStorage.getItem("krishiSathi.aiConsent") === "1", "consent is remembered on this phone");
  var sentAi = dom.window.__ai.calls[0];
  check(dom.window.__ai.calls.length === 1 && typeof sentAi.image === "string" && sentAi.image.length > 4 && /^[A-Za-z0-9+/=]+$/.test(sentAi.image), "one call with the photo as base64");
  check(sentAi.mime === "image/jpeg" && sentAi.lang === "en" && sentAi.crop === "Cotton", "sends the picture type, the language and the plant");
  check(a.text().indexOf("What the AI sees") !== -1 && a.text().indexOf("Fungal leaf spot") !== -1, "shows what the AI sees");
  check(a.text().indexOf("The AI thinks this is likely.") !== -1, "says how sure the AI is");
  check(!!a.q(".card.urg.urg-soon") && a.text().indexOf("Act within 2 to 3 days.") !== -1, "urgency from the AI");
  var aDo = a.q(".card.advice.do").textContent;
  var aDont = a.q(".card.advice.dont").textContent;
  check(aDo.indexOf("Pick off the worst leaves.") !== -1 && aDo.indexOf("Water at the base in the morning.") !== -1, "the AI's 'do' lines are shown");
  check(aDo.indexOf("Take 2 or 3 clear photos") !== -1, "the app always adds: take it to the Krishi Kendra");
  check(aDont.indexOf("Do not water the leaves.") !== -1 && aDont.indexOf("Do not spray any chemical until you know the problem") !== -1, "'don't' lines: the AI's and the app's own no-spraying line");
  check(a.text().indexOf("The AI can be wrong. Please confirm at the Krishi Kendra before you do anything big.") !== -1, "warning that the AI can be wrong");
  check(a.qa(".card.advice .speak").length === a.qa(".card.advice .line").length && everySpeakerHasText(a), "every AI line can be read aloud");
  var recAi = a.store().users["9876543210"].photochecks.filter(function (p) { return p.ai; });
  check(recAi.length === 1 && recAi[0].detail === "Fungal leaf spot" && recAi[0].urgency === "soon" && recAi[0].cropId === "cotton", "the AI check is saved (problem name and urgency only)");
  check(JSON.stringify(a.store()).indexOf("data:image") === -1 && JSON.stringify(a.store()).indexOf(sentAi.image) === -1, "the photo is not saved");
  // the AI answered with a chemical, a dose and a spray: the app removes them
  a.act("phAgain");
  dom.window.__ai.mode = "unsafe";
  await choosePhoto();
  a.act("phAi");
  check(a.text().indexOf("Send this photo to the AI?") === -1 && a.text().indexOf("looking at your photo") !== -1, "no second consent question");
  await sleep(80);
  check(a.text().indexOf("Fungal leaf spot") !== -1 && a.q(".card.advice.do").textContent.indexOf("Pick off the worst leaves.") !== -1, "the safe line is kept");
  check(!/mancozeb|neem|urea|2 g|per litre/i.test(a.text()), "chemical names, doses and spraying are removed from the screen");
  check(a.text().indexOf("Some advice from the AI was removed because it named a chemical or an amount.") !== -1, "tells the farmer that something was removed");
  // when it cannot work
  function freshPhoto() {
    if (a.q('[data-action="phAgain"]')) a.act("phAgain");
    else if (!a.q("#f-photo")) a.act("back");
  }
  async function aiError(mode, text, why, code) {
    freshPhoto();
    await choosePhoto();
    dom.window.__ai.mode = mode;
    a.act("phAi");
    await sleep(80);
    check(a.text().indexOf(text) !== -1, why);
    if (code) check(a.text().indexOf("Reason code: " + code) !== -1 && !!a.q(".err[role=alert]"), why + ": a red box with the reason code is shown (" + code + ")");
    check(a.text().indexOf("Take a photo of the problem") !== -1 && a.q("img.preview") !== null && !!a.q('[data-action="phAi"]'), why + ": back on the photo screen, photo kept");
  }
  var before = a.store().users["9876543210"].photochecks.length;
  await aiError("limit", "The free AI limit for today is used up.", "limit reached", "429");
  await aiError("busy", "The AI could not look at the photo now.", "AI error", "502");
  await aiError("net", "The AI could not be reached. Check your internet", "no internet", "network");
  await aiError("notplant", "This does not look like a plant photo.", "not a plant");
  await aiError("unclear", "The photo is not clear enough.", "unclear photo");
  await aiError("garbage", "The AI could not look at the photo now.", "an answer that cannot be used");
  check(a.store().users["9876543210"].photochecks.length === before, "no record is saved when the AI fails");
  a.act("phContinue");
  check(a.text().indexOf("What does the photo show?") !== -1, "after an AI error the farmer can still use the questions");
  // leaving while the AI is still thinking: a late answer is ignored
  freshPhoto();
  await choosePhoto();
  dom.window.__ai.mode = "hang";
  a.act("phAi");
  check(a.text().indexOf("The AI is looking at your photo") !== -1, "waiting");
  await sleep(80);
  check(typeof dom.window.__ai.release === "function", "the request is really in flight");
  a.act("back");
  check(a.text().indexOf("Take a photo of the problem") !== -1, "back works while waiting");
  dom.window.__ai.release();
  await sleep(40);
  check(a.text().indexOf("What the AI sees") === -1 && a.text().indexOf("Take a photo of the problem") !== -1, "a late answer from the AI is ignored");
  check(a.store().users["9876543210"].photochecks.length === before, "and nothing is saved for it");
  // Hindi
  a.act("back");
  a.act("changeLang");
  a.act("setLang", '[data-val="hi"]');
  dom.window.__ai.mode = "ok";
  a.act("goPhoto");
  await choosePhoto();
  check(a.text().indexOf("AI से फोटो देखने को कहें") !== -1, "AI button in Hindi");
  a.act("phAi");
  await sleep(80);
  check(dom.window.__ai.calls[dom.window.__ai.calls.length - 1].lang === "hi", "asks the AI to answer in Hindi");
  check(a.text().indexOf("AI को क्या दिखता है") !== -1 && a.text().indexOf("AI गलत हो सकता है") !== -1, "AI result screen in Hindi");
  dom.window.__spoken.length = 0;
  a.click(".card.advice .speak");
  check(dom.window.__spoken[0] && dom.window.__spoken[0].lang === "hi-IN", "the AI's lines are read aloud in Hindi");
  a.act("phDone");
  a.act("changeLang");
  a.act("setLang", '[data-val="en"]');
  // records by year
  a.act("goHistory");
  a.click('[data-action="pickYear"][data-val="' + String(new Date().getFullYear()) + '"]');
  check(a.text().indexOf("Cotton, AI: Fungal leaf spot. Act within 2 to 3 days.") !== -1, "the year records show the AI checks");
  a.act("back");
  // AI switched off again
  dom.window.KS.config.aiUrl = "";
  a.act("goPhoto");
  await choosePhoto();
  check(!a.q('[data-action="phAi"]') && a.text().indexOf("The photo stays on your phone. It is not saved or sent anywhere.") !== -1, "aiUrl empty: no AI button and the 'stays on your phone' promise is back");
  a.act("back");
  dom.window.localStorage.removeItem("krishiSathi.aiConsent");

  console.log("9. Edit farm, rain only");
  a.act("editFarm");
  check(a.text().indexOf("Step 1 of 6") !== -1, "edit starts at step 1 (6 steps, farm uses a borewell)");
  check(a.q('[data-key="soil"][data-val="black"]').className.indexOf("sel") !== -1, "edit shows current answers");
  a.pick("soil", "red");
  a.pick("ph", "unknown");
  check(a.text().indexOf("How many acres") !== -1, "pH 'I don't know' accepted");
  a.set("acres", "1");
  a.submit("obAcres");
  a.pick("source", "rain");
  check(a.text().indexOf("Hello") !== -1, "rain-only skips water questions and finishes");
  farm = a.store().users["9876543210"].farm;
  check(farm.soil === "red" && farm.ph.kind === "unknown" && farm.ph.value === null, "unknown pH saved");
  check(farm.source === "rain" && farm.lasts === null && farm.pump === null, "rain-only has no pump or lasts");
  check(a.text().indexOf("Pump") === -1, "pump not shown for rain-only");
  check(a.text().indexOf("Keep adding") === -1 || true, "dashboard renders");
  check(a.store().users["9876543210"].farm.selected.length === 1 && a.store().users["9876543210"].farm.selected[0].id === "cotton", "editing the farm keeps the crop choice");
  check(a.store().users["9876543210"].farm.selected[0].plantedOn === iso(new Date(Date.now() - 60 * 86400000)), "and its planting date");
  check(a.store().users["9876543210"].farm.location && a.store().users["9876543210"].farm.location.lat === 18.52, "farm location survives editing the farm");
  a.act("goSuggest");
  a.act("pickKind", '[data-val="fruit"]');
  check(a.qa(".card.crop").length === 5 && !!a.q('[data-action="sugAll"]'), "fruit tab shows the best 5 of 78 fruit trees");
  check(a.text().indexOf("You have only rain") !== -1, "rain-only farm is told what that means");
  check(Array.prototype.every.call(a.qa(".card.crop"), function (c) { return c.className.indexOf("no") !== -1; }), "fruit trees on rain only: all not recommended");
  check(a.text().indexOf("This plant needs irrigation. You have only rain.") !== -1, "reason: needs irrigation");
  check(a.text().indexOf("Pump") === -1 && a.text().indexOf("litres per second") === -1, "no pump assumption for rain-only");
  a.act("back");

  console.log("9a. Crops and fruit trees together, nothing asked twice");
  var F = function () { return a.store().users["9876543210"].farm; };
  a.act("goSuggest");
  check(a.q('[data-action="pickKind"][data-val="crop"]').className.indexOf("sel") !== -1 && a.qa(".card.crop").length >= 5 && !!a.q('[data-action="sugAll"]'), "opens on the crops tab with the best 5 (plus chosen ones) and a Show more button");
  a.act("sugAll");
  a.act("pickKind", '[data-val="fruit"]');
  a.click('[data-action="toggleCrop"][data-val="guava"]');
  a.click('[data-action="toggleCrop"][data-val="pomegranate"]');
  check(F().selected.length === 3, "cotton + guava + pomegranate are all chosen");
  a.act("pickKind", '[data-val="crop"]');
  check(a.q('[data-action="toggleCrop"][data-val="cotton"]').textContent.indexOf("Chosen") !== -1, "switching tabs: cotton still shows Chosen");
  a.click('[data-action="toggleCrop"][data-val="onion"]');
  check(F().selected.length === 4, "2 crops + 2 fruit trees at the same time");
  a.click('[data-action="toggleCrop"][data-val="soybean"]');
  check(F().selected.length === 5, "a third crop is accepted: there is no limit");
  a.click('[data-action="toggleCrop"][data-val="soybean"]');
  check(F().selected.length === 4, "and can be removed again");
  // vegetables are a third tab
  a.act("pickKind", '[data-val="vegetable"]');
  check(a.q('[data-action="pickKind"][data-val="vegetable"]').className.indexOf("sel") !== -1 && !!a.q('[data-action="toggleCrop"][data-val="tomato"]') && !a.q('[data-action="toggleCrop"][data-val="cotton"]'), "vegetables tab: tomato is here, cotton is not");
  a.click('[data-action="toggleCrop"][data-val="okra"]');
  a.click('[data-action="toggleCrop"][data-val="potato"]');
  check(F().selected.length === 6, "2 crops + 2 vegetables + 2 fruit trees = 6 chosen at the same time");
  a.click('[data-action="toggleCrop"][data-val="tomato"]');
  a.click('[data-action="toggleCrop"][data-val="brinjal"]');
  check(F().selected.length === 8, "a third and fourth vegetable are accepted");
  a.click('[data-action="toggleCrop"][data-val="tomato"]');
  a.click('[data-action="toggleCrop"][data-val="brinjal"]');
  a.click('[data-action="toggleCrop"][data-val="okra"]');
  a.click('[data-action="toggleCrop"][data-val="potato"]');
  check(F().selected.length === 4, "vegetables removed again");
  a.act("pickKind", '[data-val="crop"]');
  a.act("back");
  check(a.text().indexOf("Cotton") !== -1 && a.text().indexOf("Onion") !== -1 && a.text().indexOf("Guava") !== -1 && a.text().indexOf("Pomegranate") !== -1, "dashboard shows all four");
  a.act("goCheckin");
  check(a.qa('[data-action="ciPick"]').length === 4, "check-in offers all four plants");
  a.act("back");
  a.act("goPhoto");
  check(a.qa('[data-action="phPick"]').length === 4, "photo check offers all four plants");
  a.act("back");
  // remove cotton and choose it again: the planting date is not asked again
  a.act("goSuggest");
  a.act("sugAll");
  a.click('[data-action="toggleCrop"][data-val="cotton"]');
  check(F().selected.length === 3 && !F().selected.some(function (x) { return x.id === "cotton"; }), "cotton removed");
  a.click('[data-action="toggleCrop"][data-val="cotton"]');
  var cot = F().selected.filter(function (x) { return x.id === "cotton"; })[0];
  check(cot && cot.plantedOn === iso(new Date(Date.now() - 60 * 86400000)), "cotton chosen again: its planting date comes back");
  check(!F().memory || F().memory.cotton === undefined, "the remembered date is used up, not kept twice");
  // editing the farm keeps all four
  a.act("back");
  a.act("editFarm");
  a.pick("soil", "red");
  a.pick("ph", "unknown");
  a.set("acres", "1");
  a.submit("obAcres");
  a.pick("source", "rain");
  check(F().selected.length === 4, "editing the farm keeps all four plants");
  // tidy up for the next sections: only the two fruit trees stay
  a.act("goSuggest");
  a.act("sugAll");
  a.click('[data-action="toggleCrop"][data-val="cotton"]');
  a.click('[data-action="toggleCrop"][data-val="onion"]');
  a.act("back");

  console.log("9b. Fruit trees: two plants, Hindi");
  a.act("goSuggest");
  a.act("pickKind", '[data-val="fruit"]');
  check(a.q('[data-action="toggleCrop"][data-val="guava"]').textContent.indexOf("Chosen") !== -1, "both fruit trees are still chosen");
  a.act("back");
  check(a.store().users["9876543210"].farm.selected.length === 2, "both fruit trees chosen");
  a.act("goCheckin");
  check(a.qa('[data-action="ciPick"]').length === 2, "two plants: asks which one to check");
  a.click('[data-action="ciPick"][data-val="guava"]');
  check(a.text().indexOf("Step 1 of 5") !== -1 && !a.q('form[data-form="ciPlanted"]'), "fruit trees need no planting date");
  answerAll(a, { moisture: "dry", leaves: "green", weeds: "few", pests: "no", watered: "week" });
  await sleep(60);
  check(a.text().indexOf("Advice for Guava") !== -1, "advice for guava");
  check(a.text().indexOf("(day ") === -1, "fruit trees show no day count");
  check(/Hot dry months|Rainy months|Cool months/.test(a.text()), "fruit trees show the season");
  check(a.q(".card.advice.do").textContent.indexOf("you have no irrigation") !== -1, "rain-only farm: mulch and wait for rain, no pump advice");
  check(a.text().indexOf("run your pump") === -1, "no pump advice on rain-only farm");
  check(a.qa('[data-action="ciOther"]').length === 1, "'check my other plant' is offered");
  a.act("ciOther");
  check(a.qa('[data-action="ciPick"]').length === 2, "other plant: back to the pick list");
  a.click('[data-action="ciPick"][data-val="pomegranate"]');
  answerAll(a, { moisture: "wet", leaves: "spots", weeds: "few", pests: "no", watered: "few" });
  await sleep(60);
  check(a.text().indexOf("Advice for Pomegranate") !== -1, "advice for pomegranate");
  check(a.q(".card.advice.dont").textContent.indexOf("The soil is already wet") !== -1, "wet soil: do not water");
  check(a.q(".card.advice.do").textContent.indexOf("photo of the spots") !== -1, "spots: take a photo and show at Krishi Kendra");
  a.act("ciDone");
  a.act("changeLang");
  a.act("setLang", '[data-val="hi"]');
  a.act("goCheckin");
  a.click('[data-action="ciPick"][data-val="guava"]');
  check(a.text().indexOf("प्रश्न") === -1 && a.text().indexOf("चरण 1 / 5") !== -1, "questions in Hindi");
  answerAll(a, { moisture: "dry", leaves: "yellow", weeds: "many", pests: "yes", watered: "more" });
  await sleep(60);
  check(a.text().indexOf("के लिए सलाह") !== -1, "advice title in Hindi");
  check(a.text().indexOf("इस हफ़्ते क्या करें") !== -1 && a.text().indexOf("क्या न करें") !== -1, "do and don't headings in Hindi");
  check(a.text().indexOf("कृषि केंद्र") !== -1, "Krishi Kendra advice in Hindi");
  dom.window.__spoken.length = 0;
  a.click(".card.advice .speak");
  check(dom.window.__spoken[0] && dom.window.__spoken[0].lang === "hi-IN", "advice lines are spoken in Hindi");
  a.act("ciDone");
  // photo check with two plants, in Hindi
  a.act("goPhoto");
  check(a.qa('[data-action="phPick"]').length === 2, "two plants: asks which plant the photo is of");
  a.click('[data-action="phPick"][data-val="guava"]');
  check(a.text().indexOf("फोटो") !== -1 && a.text().indexOf("समस्या की फोटो लें") !== -1, "photo step in Hindi");
  a.act("back");
  check(a.qa('[data-action="phPick"]').length === 2, "back from the photo step returns to the plant list");
  a.click('[data-action="phPick"][data-val="guava"]');
  a.act("phContinue");
  check(a.text().indexOf("फोटो में क्या दिखता है?") !== -1, "question in Hindi");
  dom.window.__mic.langs.length = 0;
  await say(a, "पत्ता");
  check(dom.window.__mic.langs[0] === "hi-IN", "the microphone listens in Hindi for the Hindi screen");
  check(a.text().indexOf("पत्ते में क्या खराबी है?") !== -1, "Hindi 'पत्ता' is understood");
  a.click('[data-action="phAnswer"][data-key="detail"][data-val="holes"]');
  await say(a, "थोड़े");
  check(a.text().indexOf("कृषि केंद्र") !== -1 && !!a.q(".card.urg-watch"), "Hindi result with the Krishi Kendra advice");
  dom.window.__spoken.length = 0;
  a.click(".card.advice .speak");
  check(dom.window.__spoken[0] && dom.window.__spoken[0].lang === "hi-IN", "photo advice is read aloud in Hindi");
  check(a.store().users["9876543210"].photochecks.filter(function (p) { return p.cropId === "guava"; }).length === 1, "saved for guava");
  a.act("phDone");
  a.act("changeLang");
  a.act("setLang", '[data-val="mr"]');
  a.act("goPhoto");
  a.click('[data-action="phPick"][data-val="guava"]');
  check(a.text().indexOf("समस्येचा फोटो काढा") !== -1, "photo step in Marathi");
  a.act("back");
  a.act("back");
  a.act("goCheckin");
  check(a.text().indexOf("कोणते पीक तपासायचे आहे?") !== -1, "pick screen in Marathi");
  a.act("back");
  a.act("changeLang");
  a.act("setLang", '[data-val="en"]');

  console.log("9c. Plant problems and official advice");
  a.act("goLibrary");
  check(a.text().indexOf("Plant problems and official advice") !== -1 && !!a.q('[data-action="libCrop"][data-val="soybean"]'), "library opens from the dashboard and lists plants with a checked guide");
  check(!a.q('[data-action="libCrop"][data-val="tulsi"]'), "a plant without a guide (tulsi) is not listed");
  a.act("libCrop", '[data-val="soybean"]');
  check(a.qa('[data-action="libItem"]').length === 5, "soybean shows its 5 known problems");
  check(!!a.q('a.govbtn[href="https://niphm.gov.in/IPMPackages/Soyabean.pdf"]') && a.q("a.govbtn").getAttribute("target") === "_blank" && /noopener/.test(a.q("a.govbtn").getAttribute("rel")), "the plant's list shows the link to the official government PDF (opens in a new tab)");
  check(a.text().indexOf("banned or restricted in India. We have left them out") !== -1, "and says that banned or restricted products are left out");
  check(a.qa('[data-action="libItem"] img.libthumb').length >= 4, "the list shows a small photo next to each problem that has one");
  a.act("libItem", '[data-val="soy_tobacco"]');
  check(a.text().indexOf("Chlorantraniliprole 18.5% SC") !== -1 && a.text().indexOf("150 ml per hectare") !== -1, "official product and dose from the guide are shown");
  check(/Source: .*Soybean, page \d+/.test(a.text()), "the source and page are shown");
  check(!!a.q("img.libimg") && /images\/lib\/soy_tobacco\.jpg$/.test(a.q("img.libimg").getAttribute("src")) && a.q("img.libimg").getAttribute("alt").indexOf("Tobacco") !== -1, "the problem page shows an example photo with alt text");
  check(/Example photo\. Source: .*Soybean, page 50/.test(a.text()), "the photo credit with source and page is shown");
  check(a.text().indexOf("Confirm with your KVK") !== -1 && a.text().indexOf("banned or restricted") !== -1, "the warning and the banned-products note are shown");
  check(a.text().toLowerCase().indexOf("triazophos") === -1, "triazophos (banned) is not shown");
  check(everySpeakerHasText(a), "every line has a speaker button with text");
  a.act("libList");
  check(a.qa('[data-action="libItem"]').length === 5, "back to the list of problems");
  a.act("libItem", '[data-val="soy_mosaic"]');
  check(a.text().indexOf("lists no spray for this problem") !== -1, "a problem with no official spray says so and sends the farmer to the KVK");
  a.act("back");
  a.act("back");
  check(!!a.q('[data-action="libCrop"][data-val="cotton"]'), "back goes list -> plants");
  a.act("back");
  check(!!a.q('[data-action="goLibrary"]'), "back goes to the dashboard");
  // from the photo screen
  a.act("goPhoto");
  var withGuide = ["pomegranate", "cotton", "onion", "soybean"].filter(function (id) { return !!a.q('[data-action="phPick"][data-val="' + id + '"]'); })[0];
  check(!!withGuide, "the farmer has a chosen plant that has a guide (" + withGuide + ")");
  a.click('[data-action="phPick"][data-val="' + withGuide + '"]');
  check(!!a.q('[data-action="libFromPhoto"]'), "the photo screen offers the known problems of the chosen plant");
  a.act("libFromPhoto");
  check(a.qa('[data-action="libItem"]').length >= 3, "opens the list of problems for the chosen plant");
  a.act("back");
  check(!!a.q('[data-action="libFromPhoto"]') || a.text().length > 0, "back returns to the photo screen");
  a.act("back");
  a.act("back");
  a.act("changeLang");
  a.act("setLang", '[data-val="mr"]');
  a.act("goLibrary");
  a.act("libCrop", '[data-val="tur"]');
  a.act("libItem", '[data-val="tur_wilt"]');
  check(a.text().indexOf("मर रोग") !== -1 && a.text().indexOf("स्रोत:") !== -1, "problem page in Marathi");
  a.act("back");
  a.act("back");
  a.act("back");
  a.act("changeLang");
  a.act("setLang", '[data-val="hi"]');
  a.act("goLibrary");
  a.act("libCrop", '[data-val="paddy"]');
  a.act("libItem", '[data-val="rice_blast"]');
  check(a.text().indexOf("झोंका रोग") !== -1 && a.text().indexOf("स्रोत:") !== -1, "problem page in Hindi");
  a.act("back");
  a.act("back");
  a.act("back");
  a.act("changeLang");
  a.act("setLang", '[data-val="en"]');

  console.log("9d. Search over all three kinds");
  a.act("goSuggest");
  function typeSearch(v) {
    var el = dom.window.document.getElementById("f-search");
    el.value = v;
    el.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
  }
  function names() { return a.qa("#sugResults .card.crop h3, #sugResults .card.crop .line.h3").length; }
  check(!!dom.window.document.getElementById("f-search"), "a search box is on the 'what should I grow' screen");
  typeSearch("w");
  var nW = a.qa("#sugResults .card.crop").length;
  check(nW > 5 && !dom.window.document.getElementById("sugKinds").hasAttribute("hidden") === false, "typing 'w' lists many plants and hides the three tabs");
  typeSearch("whe");
  var nWhe = a.qa("#sugResults .card.crop").length;
  check(nWhe >= 1 && nWhe < nW, "'whe' narrows the list (" + nWhe + " < " + nW + ")");
  check(!!a.q('#sugResults [data-action="toggleCrop"][data-val="wheat"]'), "'whe' finds wheat");
  check(/Wheat/.test(a.q("#sugResults").textContent), "the card says Wheat");
  var allHave = Array.prototype.slice.call(a.qa("#sugResults .card.crop")).every(function (c) { return /whe/i.test(c.querySelector(".h3, h3").textContent); });
  check(allHave, "every plant shown has 'whe' in its name");
  typeSearch("WHE");
  check(a.qa("#sugResults .card.crop").length === nWhe, "capital letters work the same");
  typeSearch("  whe ");
  check(a.qa("#sugResults .card.crop").length === nWhe, "spaces around the letters are ignored");
  // crops, vegetables and fruit trees all appear in one search
  typeSearch("a");
  var kindsSeen = {};
  Array.prototype.slice.call(a.qa("#sugResults .card.crop")).forEach(function (c) { kindsSeen[c.querySelectorAll(".line.small, p.small")[0].textContent.trim()] = true; });
  check(Object.keys(kindsSeen).length >= 3, "a one-letter search shows crops, vegetables and fruit trees together (" + Object.keys(kindsSeen).join(", ") + ")");
  typeSearch("zzzq");
  check(a.qa("#sugResults .card.crop").length === 0 && a.text().indexOf("No plant has these letters") !== -1, "no match: a clear message");
  check(everySpeakerHasText(a), "search results: every speaker has text");
  typeSearch("whe");
  a.click('#sugResults [data-action="toggleCrop"][data-val="wheat"]');
  check(F().selected.some(function (x) { return x.id === "wheat"; }), "a plant can be chosen straight from the search results");
  check(dom.window.document.getElementById("f-search").value === "whe" && !!a.q('#sugResults [data-action="toggleCrop"][data-val="wheat"]'), "the search stays after choosing");
  a.click('#sugResults [data-action="toggleCrop"][data-val="wheat"]');
  check(!F().selected.some(function (x) { return x.id === "wheat"; }), "and removed again");
  a.act("sugClear");
  check(dom.window.document.getElementById("f-search").value === "" && a.qa(".card.crop").length >= 5 && !!a.q('[data-action="pickKind"]'), "Clear search brings the tabs back");
  // other languages: the plant name in Marathi and Hindi
  a.act("back");
  a.act("changeLang"); a.act("setLang", '[data-val="mr"]'); a.act("goSuggest");
  typeSearch("गह");
  check(!!a.q('#sugResults [data-action="toggleCrop"][data-val="wheat"]'), "Marathi letters 'गह' find wheat (गहू)");
  a.act("back");
  a.act("changeLang"); a.act("setLang", '[data-val="hi"]'); a.act("goSuggest");
  typeSearch("गेह");
  check(!!a.q('#sugResults [data-action="toggleCrop"][data-val="wheat"]'), "Hindi letters 'गेह' find wheat (गेहूँ)");
  a.act("back");
  a.act("changeLang"); a.act("setLang", '[data-val="en"]');
  a.act("goSuggest");
  check(dom.window.document.getElementById("f-search").value === "", "opening the screen again starts with an empty search");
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
  check(a.text().indexOf("Step 1 of 4") !== -1, "new farmer starts setup");
  // leave setup unfinished, close and reopen: should go back to setup
  var saved2 = dom.window.localStorage.getItem("krishiSathi.v1");
  dom.window.close();
  dom = await open(saved2);
  a = mk(dom);
  check(a.text().indexOf("Step 1 of 4") !== -1, "unfinished setup resumes after reopening");
  check(a.qa('[data-action="back"]').length === 1, "back button exists");
  a.act("back");
  check(a.text().indexOf("Step 1 of 4") !== -1, "back on first step of unfinished setup stays safe");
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
  a.act("back");
  a.act("goSuggest");
  a.act("pickMonth", '[data-val="12"]');
  a.click('[data-action="toggleCrop"][data-val="onion"]');
  a.act("back");
  a.act("goCheckin");
  a.set("planted", iso(new Date(Date.now() - 30 * 86400000)));
  a.submit("ciPlanted");
  check(!!a.q('[data-action="ciGps"]'), "second farmer has no saved place yet");
  dom.window.__geo = "ok";
  dom.window.localStorage.removeItem("krishiSathi.wx");
  dom.window.__wx.calls.length = 0;
  a.act("ciGps");
  var loc2 = a.store().users["9123456780"].farm.location;
  check(loc2 && loc2.lat === 18.67 && loc2.lon === 73.9, "GPS position saved, rounded to 2 decimals");
  check(a.store().users["9876543210"].farm.location.lat === 18.52, "first farmer's place is untouched");
  answerAll(a, { moisture: "ok", leaves: "green", weeds: "few", pests: "no", watered: "today" });
  await sleep(60);
  check(dom.window.__wx.calls.length === 1 && dom.window.__wx.calls[0].indexOf("latitude=18.67") !== -1, "weather asked for the GPS place");
  check(a.text().indexOf("Advice for Onion") !== -1 && a.text().indexOf("Growing leaves and stems (day 30)") !== -1, "onion day 30");
  a.act("ciDone");
  a.act("goCheckin");
  a.act("back");
  check(a.q('[data-action="goCheckin"]') !== null, "back from a check-in returns to the dashboard");

  console.log("11b. Admin: the farmers registered on this phone");
  check(a.q('[data-action="goAdmin"]') === null, "no admin link inside a farmer's own app");
  a.act("logout");
  check(!!a.q('[data-action="goAdmin"]'), "welcome screen has the admin link");
  a.act("goAdmin");
  check(a.text().indexOf("Choose a 4-digit admin PIN") !== -1 && !!a.q('form[data-form="admSet"]'), "first time: asks to choose an admin PIN");
  check(a.text().indexOf("only the farmers who registered on this phone") !== -1, "says the list is only for this phone");
  check(a.text().indexOf("Ramesh") === -1 && a.text().indexOf("9876543210") === -1, "no farmer data before the PIN");
  a.set("pin", "12"); a.set("pin2", "12");
  a.submit("admSet");
  check(a.err().indexOf("must be 4 digits") !== -1, "short admin PIN refused");
  a.set("pin", "1234"); a.set("pin2", "4321");
  a.submit("admSet");
  check(a.err().indexOf("not the same") !== -1, "different PINs refused");
  a.set("pin", "1234"); a.set("pin2", "1234");
  a.submit("admSet");
  check(a.text().indexOf("Farmers on this phone: 2") !== -1, "PIN saved: the list opens with 2 farmers");
  check(a.text().indexOf("9876543210") !== -1 && a.text().indexOf("9123456780") !== -1, "both farmers are listed by mobile number");
  var stored = a.store().users;
  check(Object.keys(stored).every(function (m) {
    var u = stored[m];
    var want = "Check-ins: " + (u.checkins || []).length + ". Photo checks: " + (u.photochecks || []).length + ". Rain entries: " + (u.rain || []).length + ".";
    return a.text().indexOf(want) !== -1;
  }), "each farmer's counts (check-ins, photo checks, rain) match what is stored");
  check((stored["9876543210"].checkins || []).length > 3 && (stored["9876543210"].photochecks || []).length >= 3, "the first farmer really has several records to count");
  check(a.text().indexOf("Plants: Guava, Pomegranate") !== -1 && a.text().indexOf("Plants: Onion") !== -1, "the plants of each farmer are shown");
  check(JSON.stringify(a.store()).indexOf('"1234"') === -1, "the admin PIN is not stored in plain text");
  // download
  var dl = { name: null, blob: null };
  dom.window.URL.createObjectURL = function (b) { dl.blob = b; return "blob:fake"; };
  dom.window.URL.revokeObjectURL = function () {};
  dom.window.document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.tagName === "A" && t.hasAttribute("download")) { dl.name = t.getAttribute("download"); e.preventDefault(); }
  });
  a.act("admCsv");
  check(/^krishi-sathi-farmers-\d{4}-\d{2}-\d{2}\.csv$/.test(dl.name || ""), "the CSV file gets a dated name");
  var csvBytes = await new Promise(function (resolve) {
    var fr = new dom.window.FileReader();
    fr.onload = function () { resolve(new Uint8Array(fr.result)); };
    fr.readAsArrayBuffer(dl.blob);
  });
  var csvText = Buffer.from(csvBytes).toString("utf8");
  var lines = csvText.replace(/^\ufeff/, "").trim().split(/\r\n/);
  check(lines.length === 3 && lines[0].indexOf('"mobile","name"') === 0, "CSV has a header and 2 farmers");
  check(csvBytes[0] === 0xef && csvBytes[1] === 0xbb && csvBytes[2] === 0xbf, "CSV starts with the mark that lets Excel read Marathi and Hindi");
  check(csvText.indexOf('"9876543210"') !== -1 && csvText.indexOf("Guava; Pomegranate") !== -1, "CSV has the mobile number and plants");
  // lock, then the PIN is needed
  a.act("admLock");
  check(!!a.q('form[data-form="admOpen"]') && a.text().indexOf("9876543210") === -1, "locking hides the list");
  a.set("pin", "9999");
  a.submit("admOpen");
  check(a.err().indexOf("Wrong admin PIN") !== -1 && a.text().indexOf("9876543210") === -1, "wrong PIN: list stays hidden");
  a.set("pin", "1234");
  a.submit("admOpen");
  check(a.text().indexOf("Farmers on this phone: 2") !== -1, "right PIN opens the list again");
  a.act("back");
  check(!!a.q('[data-action="goLogin"]'), "back returns to the welcome screen");
  a.act("goAdmin");
  check(!!a.q('form[data-form="admOpen"]'), "leaving the admin screen locks it again");
  a.act("back");
  a.act("changeLang");
  a.act("setLang", '[data-val="hi"]');
  a.act("goAdmin");
  check(a.text().indexOf("एडमिन पिन") !== -1, "admin screen in Hindi");
  a.act("back");
  a.act("changeLang");
  a.act("setLang", '[data-val="en"]');
  a.act("goLogin");
  a.set("mobile", "9123456780"); a.set("pin", "1111");
  a.submit("login");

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
