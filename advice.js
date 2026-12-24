/* Krishi Sathi - weekly "do / don't" advice.
   Plain rules, no guessing by a black box, so every line can be explained to a farmer and an examiner.

   Inputs: the plant, the farm, the planting date, today's date, the farmer's 5 answers,
   rain the farmer recorded in the last 7 days, and the weather forecast (may be missing).
   Output: the growth stage, one irrigation decision, and a list of do / don't items.

   SAFETY: this never gives a pesticide name or dose. For insects and disease it says
   "take a photo, show a leaf at your Krishi Kendra, do not spray blindly, follow the label". */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});

  var M2_PER_ACRE = 4046.86;

  // how many days ago the farmer last watered (or it last rained well), from the 4 answers
  var GAP_DAYS = { today: 0, few: 2, week: 5, more: 9 };

  // APPROX: how much of the peak water need a fruit tree has in each month
  var SEASON_FACTOR = { 1: 0.4, 2: 0.55, 3: 0.75, 4: 0.9, 5: 1, 6: 0.5, 7: 0.4, 8: 0.4, 9: 0.5, 10: 0.6, 11: 0.45, 12: 0.4 };

  function round1(x) {
    return Math.round(x * 10) / 10;
  }

  function parseISO(s) {
    var p = String(s).split("-");
    return Date.UTC(+p[0], +p[1] - 1, +p[2]);
  }

  function daysBetween(fromISO, toISO) {
    return Math.round((parseISO(toISO) - parseISO(fromISO)) / 86400000);
  }

  /* ---------- growth stage ---------- */
  function pickStage(crop, plantedOn, today) {
    if (crop.perennial) {
      var month = parseInt(String(today).slice(5, 7), 10);
      for (var i = 0; i < crop.seasons.length; i++) {
        if (crop.seasons[i].months.indexOf(month) !== -1) {
          var sn = crop.seasons[i];
          return { nameKey: sn.nameKey, water: sn.water, day: null, tips: sn.tips };
        }
      }
      return null;
    }
    if (!plantedOn || !crop.stages) return null;
    var day = Math.max(0, daysBetween(plantedOn, today));
    var chosen = crop.stages[crop.stages.length - 1];
    for (var j = 0; j < crop.stages.length; j++) {
      if (day >= crop.stages[j].from && day <= crop.stages[j].to) {
        chosen = crop.stages[j];
        break;
      }
    }
    return { nameKey: chosen.nameKey, water: chosen.water, day: day, tips: chosen.tips };
  }

  /* ---------- weather numbers ---------- */
  function weatherNumbers(days) {
    var w = { available: false, rain2: 0, rain3: 0, tmax3: null };
    if (!days || !days.length) return w;
    w.available = true;
    for (var i = 0; i < days.length && i < 3; i++) {
      var r = Number(days[i].rain) || 0;
      if (i < 2) w.rain2 += r;
      w.rain3 += r;
      if (days[i].tmax !== null && days[i].tmax !== undefined) {
        w.tmax3 = w.tmax3 === null ? days[i].tmax : Math.max(w.tmax3, days[i].tmax);
      }
    }
    w.rain2 = round1(w.rain2);
    w.rain3 = round1(w.rain3);
    return w;
  }

  /* ---------- the watering decision ---------- */
  function irrigation(crop, farm, stage, ans, w, rain7) {
    var rainOnly = farm.source === "rain";
    var moisture = ans.moisture || "ok";
    var drooping = ans.leaves === "droop";

    if (stage && stage.water === "stop") return { action: "stop" };
    if (moisture === "wet") return { action: "skip_wet" };

    if (w.available && w.rain2 >= 10) {
      // a dry soil with drooping leaves is the only reason to water before 20 mm of rain
      if (!(moisture === "dry" && drooping && w.rain2 < 20)) return { action: "wait_rain", mm: w.rain2 };
    }

    if (rainOnly) return moisture === "dry" ? { action: "rain_only_dry" } : { action: "ok" };

    if (moisture === "dry") return { action: "now" };
    if (rain7 >= 40) return { action: "ok" };

    var gap = GAP_DAYS[ans.watered];
    var interval = crop.waterIntervalDays * (stage && stage.water === "critical" ? 0.7 : 1);
    var noRainSoon = !w.available || w.rain3 < 5;
    if (gap !== undefined && gap >= interval && rain7 < 20 && noRainSoon) return { action: "soon" };
    return { action: "ok" };
  }

  // pump hours to water 1 acre of this plant once (uses the pump-flow assumption from engine.js)
  function pumpHours(crop, farm, month) {
    var lps = KS.engine.FLOW_LPS[farm.source];
    if (!lps) return null;
    var depth = crop.perennial ? 2 * crop.peakMmDay * (SEASON_FACTOR[month] || 0.5) : crop.irrigDepthMm;
    if (!depth) return null;
    var litres = (depth / crop.efficiency) * M2_PER_ACRE;
    var hours = litres / (lps * 3600);
    return { h: Math.max(0.5, Math.round(hours * 2) / 2), lps: lps };
  }

  /* ---------- everything together ---------- */
  function compute(input) {
    var crop = input.crop;
    var farm = input.farm;
    var ans = input.answers || {};
    var today = input.today;
    var month = parseInt(String(today).slice(5, 7), 10);
    var rain7 = Number(input.rain7) || 0;

    var stage = pickStage(crop, input.plantedOn, today);
    var w = weatherNumbers(input.forecast && input.forecast.days ? input.forecast.days : null);
    var irr = irrigation(crop, farm, stage, ans, w, rain7);

    var items = [];
    var seen = {};
    function add(kind, key, params) {
      var id = kind + "|" + key;
      if (seen[id]) return;
      seen[id] = true;
      items.push({ kind: kind, key: key, params: params || null });
    }

    // 1. water
    if (irr.action === "stop") add("dont", "a_water_stop");
    else if (irr.action === "skip_wet") add("dont", "a_water_skip_wet");
    else if (irr.action === "wait_rain") add("dont", "a_water_wait_rain", { mm: irr.mm });
    else if (irr.action === "now") add("do", "a_water_now");
    else if (irr.action === "soon") add("do", "a_water_soon");
    else if (irr.action === "rain_only_dry") add("do", "a_rain_only_dry");
    else add("do", "a_water_ok");

    if (irr.action === "now" || irr.action === "soon") {
      var ph = pumpHours(crop, farm, month);
      if (ph) add("do", "a_pump_hours", { h: ph.h, lps: ph.lps });
    }

    // 2. weather warnings
    if (w.available && w.rain3 >= 40) {
      add("dont", "a_heavy_rain_nospray");
      add("do", "a_heavy_rain_drain");
    }
    if (w.available && w.tmax3 !== null && w.tmax3 >= 38 && (irr.action === "now" || irr.action === "soon")) {
      add("do", "a_heat");
    }

    // 3. what the farmer sees in the field
    if (ans.weeds === "many") add("do", "a_weeds_many");
    if (ans.pests === "yes") {
      add("do", "a_pest_yes");
      add("dont", "a_dont_spray_blind");
    }
    if (ans.leaves === "yellow") {
      add("do", "a_leaf_yellow");
      add("dont", "a_leaf_yellow_dont");
    } else if (ans.leaves === "droop" && ans.moisture !== "dry") {
      add("do", "a_leaf_droop");
    } else if (ans.leaves === "spots") {
      add("do", "a_leaf_spots");
      add("dont", "a_dont_spray_blind");
    }

    // 4. tips for this growth stage
    var tipCount = 0;
    if (stage && stage.tips) {
      stage.tips.forEach(function (t) {
        if (tipCount >= 3) return;
        // do not repeat what the farmer's own answers already produced
        if (t[1] === "t_weed_early" && ans.weeds === "many") return;
        if (t[1] === "t_scout" && (ans.pests === "yes" || ans.leaves === "spots" || ans.leaves === "yellow")) return;
        add(t[0], t[1]);
        tipCount++;
      });
    } else {
      add("do", "t_scout");
    }

    return {
      stage: stage ? { nameKey: stage.nameKey, water: stage.water, day: stage.day } : null,
      weather: w,
      rain7: round1(rain7),
      irrigation: irr,
      items: items
    };
  }

  KS.advice = {
    compute: compute,
    pickStage: pickStage,
    daysBetween: daysBetween,
    pumpHours: pumpHours,
    GAP_DAYS: GAP_DAYS
  };
})();
