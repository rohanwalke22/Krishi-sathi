/* Tests for the weekly advice engine and the weather module. */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var root = path.join(__dirname, "..");

// a tiny fake browser: localStorage + a fetch we control
var store = {};
var fetchCalls = 0;
var fetchMode = "ok"; // ok | fail | bad
var fetchBody = null;
var sb = {
  window: {
    localStorage: {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
      setItem: function (k, v) { store[k] = String(v); }
    },
    fetch: function () {
      fetchCalls++;
      if (fetchMode === "fail") return Promise.reject(new Error("offline"));
      if (fetchMode === "bad") return Promise.resolve({ ok: true, json: function () { return Promise.resolve({ nothing: 1 }); } });
      return Promise.resolve({ ok: true, json: function () { return Promise.resolve(fetchBody); } });
    }
  },
  setTimeout: setTimeout,
  clearTimeout: clearTimeout
};
vm.createContext(sb);
["js/crops.js", "js/engine.js", "js/advice.js", "js/weather.js", "js/places.js"].forEach(function (f) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), sb, { filename: f });
});
var KS = sb.window.KS;
var A = KS.advice;

var passed = 0;
var failed = 0;
function check(cond, msg) {
  if (cond) passed++;
  else {
    failed++;
    console.log("  FAIL: " + msg);
  }
}
function has(res, kind, key) {
  return res.items.some(function (i) { return i.kind === kind && i.key === key; });
}
function count(res, key) {
  return res.items.filter(function (i) { return i.key === key; }).length;
}
function fc(rains, tmaxs) {
  return {
    days: rains.map(function (r, i) {
      return { date: "2026-12-" + (23 + i), rain: r, tmax: tmaxs ? tmaxs[i] : 30 };
    })
  };
}

var TODAY = "2026-12-23";
var farm = { type: "crop", soil: "black", ph: { kind: "neutral", value: 7 }, acres: 2, source: "borewell", lasts: "feb", pump: 4 };
var rainFarm = { type: "crop", soil: "black", ph: { kind: "neutral", value: 7 }, acres: 2, source: "rain", lasts: null, pump: null };
var onion = KS.crops.get("onion");
var soy = KS.crops.get("soybean");
var pom = KS.crops.get("pomegranate");

function run(crop, f, daysAgo, ans, forecast, rain7, today) {
  var t = today || TODAY;
  var planted = daysAgo === null ? null : new Date(Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 1, +t.slice(8, 10) - daysAgo)).toISOString().slice(0, 10);
  return A.compute({
    crop: crop, farm: f, plantedOn: planted, today: t,
    answers: Object.assign({ moisture: "ok", leaves: "green", weeds: "few", pests: "no", watered: "today" }, ans || {}),
    forecast: forecast || null, rain7: rain7 || 0
  });
}

console.log("Dates and stages");
check(A.daysBetween("2026-12-01", "2026-12-23") === 22, "22 days between 1 Dec and 23 Dec");
check(A.daysBetween("2026-02-27", "2026-03-02") === 3, "month ends counted right");
check(run(soy, farm, 10).stage.nameKey === "st_establish", "soybean day 10: settling in");
check(run(soy, farm, 60).stage.nameKey === "st_flower" && run(soy, farm, 60).stage.water === "critical", "soybean day 60: flowering, critical water");
check(run(soy, farm, 120).stage.water === "stop", "soybean day 120: stop watering");
check(run(soy, farm, 500).stage.nameKey === "st_mature", "very old planting date stays on the last stage");
check(run(onion, farm, 0).stage.day === 0 && run(onion, farm, 0).stage.nameKey === "st_establish", "onion day 0");
check(run(onion, farm, 80).stage.nameKey === "st_bulb", "onion day 80: bulb forming");
check(run(pom, farm, null, null, null, 0, "2027-04-10").stage.nameKey === "st_hot", "pomegranate in April: hot months");
check(run(pom, farm, null, null, null, 0, "2026-12-23").stage.nameKey === "st_cool", "pomegranate in December: cool months");
check(run(pom, farm, null, null, null, 0, "2027-08-10").stage.nameKey === "st_monsoon", "pomegranate in August: rainy months");
check(run(pom, farm, null).stage.day === null, "fruit trees have no day count");

console.log("Watering decision");
var r = run(onion, farm, 80, { moisture: "dry" }, fc([0, 0, 0, 0]));
check(r.irrigation.action === "now", "dry soil, no rain coming: water now");
check(has(r, "do", "a_water_now") && has(r, "do", "a_pump_hours"), "gives pump hours too");
check(r.items.filter(function (i) { return i.key === "a_pump_hours"; })[0].params.h === 21, "onion: about 21 pump hours per acre at 2 L/s");
r = run(onion, farm, 80, { moisture: "wet" }, fc([0, 0, 0, 0]));
check(r.irrigation.action === "skip_wet" && has(r, "dont", "a_water_skip_wet"), "wet soil: do not water");
r = run(onion, farm, 80, { moisture: "dry" }, fc([6, 6, 0, 0]));
check(r.irrigation.action === "wait_rain" && has(r, "dont", "a_water_wait_rain") && r.irrigation.mm === 12, "dry soil but 12 mm rain in 2 days: wait");
r = run(onion, farm, 80, { moisture: "dry", leaves: "droop" }, fc([6, 6, 0, 0]));
check(r.irrigation.action === "now", "dry soil + drooping leaves + only 12 mm coming: water now");
r = run(onion, farm, 80, { moisture: "dry", leaves: "droop" }, fc([15, 10, 0, 0]));
check(r.irrigation.action === "wait_rain", "dry + drooping but 25 mm coming: still wait");
r = run(onion, farm, 120, { moisture: "dry", leaves: "droop" }, fc([0, 0, 0, 0]));
check(r.irrigation.action === "stop" && has(r, "dont", "a_water_stop") && !has(r, "do", "a_water_now"), "onion near harvest: stop, even if dry");
r = run(onion, farm, 30, { moisture: "ok", watered: "more" }, fc([0, 0, 0, 0]), 0);
check(r.irrigation.action === "soon", "moist soil but over a week since water: water soon");
r = run(onion, farm, 30, { moisture: "ok", watered: "few" }, fc([0, 0, 0, 0]), 0);
check(r.irrigation.action === "ok", "watered 2-3 days ago: no need");
r = run(onion, farm, 30, { moisture: "ok", watered: "more" }, fc([0, 0, 0, 0]), 25);
check(r.irrigation.action === "ok", "25 mm of recorded rain this week: no need");
r = run(onion, farm, 30, { moisture: "ok", watered: "more" }, fc([6, 0, 0, 0]), 0);
check(r.irrigation.action === "soon" || r.irrigation.action === "ok", "small forecast rain does not break it");
r = run(onion, farm, 30, { moisture: "ok", watered: "more" }, fc([3, 3, 0, 0]), 0);
check(r.irrigation.action === "ok", "6 mm in 3 days: skip the extra watering");
r = run(onion, farm, 30, { moisture: "ok", watered: "more" }, null, 0);
check(r.irrigation.action === "soon" && r.weather.available === false, "no forecast: still gives advice from answers");
r = run(onion, farm, 30, { moisture: "ok", watered: "more" }, fc([0, 0, 0, 0]), 45);
check(r.irrigation.action === "ok", "45 mm recorded this week: soil has enough");

console.log("Rain-only farm");
r = run(soy, rainFarm, 50, { moisture: "dry" }, fc([0, 0, 0, 0]));
check(r.irrigation.action === "rain_only_dry" && has(r, "do", "a_rain_only_dry") && !has(r, "do", "a_pump_hours"), "rain only, dry: mulch and weeds, no pump advice");
r = run(soy, rainFarm, 50, { moisture: "ok", watered: "more" }, fc([0, 0, 0, 0]));
check(r.irrigation.action === "ok", "rain only, moist: no watering advice");
r = run(soy, rainFarm, 50, { moisture: "dry" }, fc([20, 0, 0, 0]));
check(r.irrigation.action === "wait_rain", "rain only, dry, rain tomorrow: wait for it");

console.log("Weather warnings");
r = run(onion, farm, 30, { moisture: "ok" }, fc([20, 15, 10, 0]));
check(has(r, "dont", "a_heavy_rain_nospray") && has(r, "do", "a_heavy_rain_drain"), "45 mm in 3 days: do not spray, clear drains");
r = run(onion, farm, 30, { moisture: "ok" }, fc([5, 5, 5, 0]));
check(!has(r, "dont", "a_heavy_rain_nospray"), "15 mm: no heavy-rain warning");
r = run(onion, farm, 80, { moisture: "dry" }, fc([0, 0, 0, 0], [40, 38, 36, 35]));
check(has(r, "do", "a_heat"), "40 degrees and watering: water early or late");
r = run(onion, farm, 80, { moisture: "wet" }, fc([0, 0, 0, 0], [40, 38, 36, 35]));
check(!has(r, "do", "a_heat"), "no heat tip when no watering is needed");
check(r.weather.tmax3 === 40 && r.weather.rain3 === 0, "weather numbers: hottest 40, rain 0");

console.log("What the farmer sees");
r = run(onion, farm, 30, { pests: "yes" });
check(has(r, "do", "a_pest_yes") && has(r, "dont", "a_dont_spray_blind"), "insects: photo + Krishi Kendra, no blind spraying");
r = run(onion, farm, 30, { pests: "yes", leaves: "spots" });
check(count(r, "a_dont_spray_blind") === 1, "'do not spray blindly' is shown once");
r = run(onion, farm, 30, { leaves: "yellow" });
check(has(r, "do", "a_leaf_yellow") && has(r, "dont", "a_leaf_yellow_dont"), "yellow leaves: check, do not add water or fertiliser");
r = run(onion, farm, 30, { leaves: "droop", moisture: "dry" });
check(!has(r, "do", "a_leaf_droop") && has(r, "do", "a_water_now"), "drooping + dry: just water");
r = run(onion, farm, 30, { leaves: "droop", moisture: "ok" });
check(has(r, "do", "a_leaf_droop"), "drooping + moist: check roots");
r = run(onion, farm, 30, { weeds: "many" });
check(has(r, "do", "a_weeds_many"), "many weeds: remove them");
r = run(onion, farm, 30, { weeds: "few" });
check(!has(r, "do", "a_weeds_many"), "few weeds: nothing said");

console.log("Stage tips and pump hours");
r = run(soy, farm, 60, {});
check(has(r, "do", "t_critical_water") && has(r, "do", "t_soy_protective"), "soybean flowering tips");
r = run(soy, farm, 120, {});
check(has(r, "do", "t_soy_harvest"), "soybean maturity: harvest tip");
var ph = A.pumpHours(pom, farm, 5);
check(ph && ph.h === 6 && ph.lps === 2, "pomegranate in May: about 6 hours per acre");
check(A.pumpHours(pom, rainFarm, 5) === null, "no pump hours for rain-only");
check(A.pumpHours(pom, farm, 12).h < ph.h, "less pump time in December than May");
check(A.pumpHours(KS.crops.get("onion"), { source: "river" }, 12).h < A.pumpHours(onion, farm, 12).h, "river (6 L/s) needs fewer hours than borewell (2 L/s)");

console.log("Sweep: safety rules hold for every combination");
var problems = 0;
var combos = 0;
var forecasts = [null, fc([0, 0, 0, 0]), fc([6, 6, 0, 0]), fc([20, 15, 10, 0], [41, 39, 38, 36]), fc([30, 0, 0, 0])];
var farms = [farm, rainFarm];
var daysList = [0, 10, 30, 50, 80, 100, 115, 130, 200];
KS.crops.list.forEach(function (c) {
  farms.forEach(function (f) {
    daysList.forEach(function (d) {
      ["dry", "ok", "wet"].forEach(function (m) {
        ["green", "yellow", "droop", "spots"].forEach(function (l) {
          ["few", "many"].forEach(function (w) {
            ["no", "yes"].forEach(function (p) {
              ["today", "few", "week", "more"].forEach(function (wt) {
                forecasts.forEach(function (fcast) {
                  [0, 25, 50].forEach(function (r7) {
                    ["2026-12-23", "2027-05-10", "2027-08-10"].forEach(function (today) {
                      combos++;
                      var res = A.compute({
                        crop: c, farm: f, plantedOn: c.perennial ? null : new Date(Date.UTC(+today.slice(0, 4), +today.slice(5, 7) - 1, +today.slice(8, 10) - d)).toISOString().slice(0, 10),
                        today: today, answers: { moisture: m, leaves: l, weeds: w, pests: p, watered: wt }, forecast: fcast, rain7: r7
                      });
                      var acts = ["now", "soon", "wait_rain", "skip_wet", "stop", "ok", "rain_only_dry"];
                      if (acts.indexOf(res.irrigation.action) === -1) problems++;
                      if (!res.items.length) problems++;
                      var keys = {};
                      res.items.forEach(function (i) {
                        if (i.kind !== "do" && i.kind !== "dont") problems++;
                        if (!/^(a|t)_[a-z_0-9]+$/.test(i.key)) problems++;
                        if (keys[i.kind + i.key]) problems++;
                        keys[i.kind + i.key] = 1;
                        if (i.params) Object.keys(i.params).forEach(function (k) { if (typeof i.params[k] === "number" && !isFinite(i.params[k])) problems++; });
                      });
                      var waterNow = res.items.some(function (i) { return i.key === "a_water_now" || i.key === "a_water_soon"; });
                      if (res.stage && res.stage.water === "stop" && waterNow) problems++;
                      if (m === "wet" && waterNow) problems++;
                      if (f.source === "rain" && res.items.some(function (i) { return i.key === "a_pump_hours"; })) problems++;
                      if (f.source === "rain" && waterNow) problems++;
                      // never an instruction to spray or dose anything specific
                      if (res.items.some(function (i) { return /spray_now|dose|pesticide/.test(i.key); })) problems++;
                      // water now only with dry soil, or a long gap with moist soil
                      if (res.irrigation.action === "now" && m !== "dry") problems++;
                      // exactly one watering line
                      var water = res.items.filter(function (i) { return /^a_(water_|rain_only)/.test(i.key); });
                      if (water.length !== 1) problems++;
                    });
                  });
                });
              });
            });
          });
        });
      });
    });
  });
});
check(problems === 0, combos + " combinations of plant, soil feel, leaves, pests, forecast and rain all follow the safety rules (" + problems + " problems)");

console.log("Places");
check(KS.places.list.length === 35, "35 districts");
check(KS.places.list.every(function (p) {
  return p.name.en && p.name.mr && p.name.hi && p.lat > 15 && p.lat < 23 && p.lon > 72 && p.lon < 81;
}), "all districts have 3 names and coordinates inside Maharashtra");
check(KS.places.get("pune").lat === 18.52, "Pune found");

async function weatherTests() {
  console.log("Weather module");
  var W = KS.weather;
  check(W.parse(null) === null && W.parse({}) === null && W.parse({ daily: { time: [] } }) === null, "parse rejects empty or wrong data");
  check(W.parse({ daily: { time: ["2026-12-23"], precipitation_sum: [1, 2] } }) === null, "parse rejects arrays of different length");
  var good = { daily: { time: ["2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26"], precipitation_sum: [0, 4.26, null, 12], temperature_2m_max: [31.2, 30, 29.94, null] } };
  var p = W.parse(good);
  check(p.length === 4 && p[1].rain === 4.3 && p[2].rain === 0 && p[3].tmax === null && p[2].tmax === 29.9, "parse rounds numbers and handles nulls");

  fetchBody = good;
  fetchCalls = 0;
  var loc = { lat: 18.52, lon: 73.86 };
  var got = await W.get(loc, { today: "2026-12-23" });
  check(got && got.days.length === 4 && got.cached === false && fetchCalls === 1, "first call fetches from the network");
  got = await W.get(loc, { today: "2026-12-23" });
  check(got && got.cached === true && fetchCalls === 1, "second call uses the saved forecast (no network)");

  // old cache + network down -> still gives the saved forecast
  var k = Object.keys(JSON.parse(store["krishiSathi.wx"]))[0];
  var c = JSON.parse(store["krishiSathi.wx"]);
  c[k].at = Date.now() - 5 * 60 * 60 * 1000;
  store["krishiSathi.wx"] = JSON.stringify(c);
  fetchMode = "fail";
  got = await W.get(loc, { today: "2026-12-23" });
  check(got && got.cached === true && got.days.length === 4, "offline: uses a forecast that is 5 hours old");

  // tomorrow, cache from today, offline: today's day is dropped
  got = await W.get(loc, { today: "2026-12-24" });
  check(got && got.days[0].date === "2026-12-24" && got.days.length === 3, "next day, offline: past days are dropped");

  c[k].at = Date.now() - 3 * 24 * 60 * 60 * 1000;
  store["krishiSathi.wx"] = JSON.stringify(c);
  got = await W.get(loc, { today: "2026-12-23" });
  check(got === null, "offline and forecast 3 days old: no weather (null)");

  store = {};
  got = await W.get(loc, { today: "2026-12-23" });
  check(got === null, "offline and nothing saved: null");
  fetchMode = "bad";
  got = await W.get(loc, { today: "2026-12-23" });
  check(got === null, "unreadable answer: null");
  fetchMode = "ok";
  check((await W.get(null)) === null && (await W.get({ lat: "x", lon: 1 })) === null, "no location: null");
  store = {};
  fetchBody = { daily: { time: ["2026-12-20", "2026-12-21"], precipitation_sum: [0, 0], temperature_2m_max: [30, 30] } };
  got = await W.get(loc, { today: "2026-12-23" });
  check(got === null, "forecast with only past days: null");

  console.log("\n" + passed + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
}

weatherTests().catch(function (e) {
  console.log("TEST CRASHED: " + (e && e.stack ? e.stack : e));
  process.exit(1);
});
