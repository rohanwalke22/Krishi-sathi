/* Krishi Sathi - water budget and crop recommender.
   Plain rule-based maths, so every answer can be explained to a farmer and to an interviewer.

   How a plant is scored (0-100):
     soil 15%  +  pH 10%  +  water 30%  +  profit 35%  +  planting time 10%
   A plant whose water score is 20 or less is capped at 45 and marked "not recommended". */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});

  var WEIGHTS = { soil: 0.15, ph: 0.1, water: 0.3, profit: 0.35, timing: 0.1 };

  // ASSUMPTION: typical pump delivery in litres per second. A real farmer's pump can differ.
  // Day 3+ will ask the farmer for pump HP or measured flow.
  var FLOW_LPS = { well: 3, borewell: 2, river: 6, pond: 2 };

  var M2_PER_ACRE = 4046.86; // 1 mm of water on 1 acre = 4,047 litres

  // Dry-season months counted from October. June to September is monsoon (idx 0 = rain covers it).
  function dryIdx(month) {
    var map = { 10: 1, 11: 2, 12: 3, 1: 4, 2: 5, 3: 6, 4: 7, 5: 8 };
    return map[month] || 0;
  }

  // How long the farmer's water lasts, as a dry-season index
  var LASTS_IDX = { dec: 3, feb: 5, apr: 7, jun: 8, all: 99 };

  function monthsAway(from, to) {
    return (to - from + 12) % 12;
  }

  function wrap(m) {
    return ((m - 1) % 12) + 1;
  }

  function round1(x) {
    return Math.round(x * 10) / 10;
  }

  function roundTo(x, step) {
    return Math.round(x / step) * step;
  }

  function contains(arr, v) {
    return arr.indexOf(v) !== -1;
  }

  /* ---------- water supply ---------- */
  // mm of water per day that the farmer's pump can put on the whole farm, before losses
  function supplyMmPerDay(farm) {
    if (!farm || farm.source === "rain") return 0;
    var lps = FLOW_LPS[farm.source] || 0;
    var litresPerDay = lps * 3600 * (farm.pump || 0);
    return litresPerDay / (farm.acres * M2_PER_ACRE);
  }

  /* ---------- the five sub-scores ---------- */
  function soilScore(crop, farm) {
    if (farm.soil === "unknown" || !crop.soil[farm.soil]) return { score: 60, tone: "warn", key: "r_soil_unknown" };
    var s = crop.soil[farm.soil];
    var key = s >= 85 ? "r_soil_good" : s >= 60 ? "r_soil_ok" : "r_soil_poor";
    var tone = s >= 85 ? "good" : s >= 60 ? "warn" : "bad";
    return { score: s, tone: tone, key: key };
  }

  function phScore(crop, farm) {
    var p = farm.ph || { kind: "unknown", value: null };
    var v = p.value;
    if (v === null || v === undefined) {
      if (p.kind === "acid") v = 6.0;
      else if (p.kind === "neutral") v = 7.0;
      else if (p.kind === "alkaline") v = 8.2;
      else return { score: 60, tone: "warn", key: "r_ph_unknown" };
    }
    var c = crop.ph;
    if (v >= c.idealLo && v <= c.idealHi) return { score: 100, tone: "good", key: "r_ph_good" };
    if (v >= c.okLo && v <= c.okHi) return { score: 65, tone: "warn", key: "r_ph_ok" };
    return { score: 20, tone: "bad", key: "r_ph_bad" };
  }

  function timeScoreFromShort(n) {
    return n <= 0 ? 100 : n === 1 ? 55 : n === 2 ? 30 : 15;
  }

  // water score for one plan (one planting month). Returns score plus the facts used.
  function waterScore(crop, farm, sowMonth) {
    var out = { score: 0, shortMonths: 0, supply: 0, ratio: null, fitAcres: null, reasons: [], rainfed: false };
    var rainOnly = farm.source === "rain";
    var lastsIdx = LASTS_IDX[farm.lasts] || (rainOnly ? 0 : 0);
    var supply = supplyMmPerDay(farm) * crop.efficiency;
    out.supply = round1(supply);

    var planRainfed = !crop.perennial && contains(crop.rainfedMonths, sowMonth);
    out.rainfed = planRainfed;

    // 1. Months of the plant's life where rain does not cover and the farmer's water has already ended
    var short = 0;
    if (crop.perennial) {
      short = Math.max(0, crop.waterUntilIdx - lastsIdx);
    } else {
      var months = crop.durationMonths;
      for (var i = 0; i < months; i++) {
        var isLast = i === months - 1;
        if (isLast) continue; // irrigation stops before harvest
        var d = dryIdx(wrap(sowMonth + i));
        if (d > 0 && d > lastsIdx) short++;
      }
    }
    out.shortMonths = short;

    // 2. No irrigation at all
    if (rainOnly) {
      if (planRainfed) {
        out.score = 70;
        out.reasons.push({ key: "r_rain_only_ok", tone: "warn" });
      } else {
        out.score = 0;
        out.reasons.push({ key: "r_norain", tone: "bad" });
      }
      return out;
    }

    // 3. Months covered?
    var timeScore = timeScoreFromShort(short);

    // 4. Rain-grown plan: irrigation is only a back-up
    if (planRainfed) {
      out.score = Math.max(timeScore, 70);
      if (short === 0) out.reasons.push({ key: "r_time_rain", tone: "good" });
      else out.reasons.push({ key: "r_time_short", tone: "warn", params: { n: short } });
      return out;
    }

    // 5. Irrigated plan: also check how much water the pump gives at the peak
    var peak = crop.peakMmDay;
    var ratio = supply / peak;
    out.ratio = ratio;
    var flowScore = ratio >= 1 ? 100 : ratio >= 0.7 ? 75 : ratio >= 0.4 ? 45 : 15;
    out.fitAcres = round1(farm.acres * Math.min(1, ratio));
    out.score = Math.min(timeScore, flowScore);

    if (short === 0) out.reasons.push({ key: "r_time_ok", tone: "good" });
    else out.reasons.push({ key: "r_time_short", tone: short >= 2 ? "bad" : "warn", params: { n: short } });

    var p = { s: round1(supply), p: peak, a: out.fitAcres };
    if (ratio >= 1) out.reasons.push({ key: "r_flow_ok", tone: "good", params: p });
    else if (ratio >= 0.7) out.reasons.push({ key: "r_flow_part", tone: "warn", params: p });
    else out.reasons.push({ key: "r_flow_low", tone: "bad", params: p });
    return out;
  }

  /* ---------- profit ---------- */
  // Rs per acre per year. Price used = middle of the weak-market price and today's price,
  // so a very volatile crop like onion is not judged only on a good day.
  function profit(crop, farm) {
    // a price that was not confirmed (priceRough) is never used on a good day: the weak-market price is used
    var price = crop.priceRough ? crop.priceLow : (crop.priceNow + crop.priceLow) / 2;
    if (crop.perennial) {
      var bearing = crop.yieldBearing * price - crop.annualCost;
      var horizon = 10;
      var years = horizon - crop.yearsToIncome;
      var avg = (bearing * years - crop.establishment) / horizon;
      return { perAcre: roundTo(avg, 100), price: roundTo(price, 50), bearing: roundTo(bearing, 100) };
    }
    var rain = farm.source === "rain";
    var y = rain && crop.yieldRainfed ? crop.yieldRainfed : crop.yieldIrrigated;
    var cost = rain && crop.costRainfed ? crop.costRainfed : crop.costIrrigated;
    return { perAcre: roundTo(y * price - cost, 100), price: roundTo(price, 50), bearing: null };
  }

  function profitScore(perAcre) {
    return Math.max(0, Math.min(100, perAcre / 1000));
  }

  function timingScore(away) {
    return away === 0 ? 100 : away <= 2 ? 85 : away <= 5 ? 70 : 55;
  }

  /* ---------- one plan, one plant ---------- */
  function evaluatePlan(crop, farm, planMonth, sowMonth) {
    var soil = soilScore(crop, farm);
    var ph = phScore(crop, farm);
    var water = waterScore(crop, farm, sowMonth);
    var pr = profit(crop, farm);
    var ps = profitScore(pr.perAcre);
    var away = monthsAway(planMonth, sowMonth);
    var ts = timingScore(away);

    var total =
      soil.score * WEIGHTS.soil +
      ph.score * WEIGHTS.ph +
      water.score * WEIGHTS.water +
      ps * WEIGHTS.profit +
      ts * WEIGHTS.timing;

    // Niche plants (small market, special climate or local buyer): a guess must not put them first
    if (crop.niche) total = total * 0.8;
    var blocked = water.score <= 20;
    if (blocked && total > 45) total = 45;
    total = Math.round(total);
    var verdict = blocked ? "no" : total >= 70 ? "good" : total >= 50 ? "maybe" : "no";
    if (crop.niche && verdict === "good") verdict = "maybe";

    var reasons = [];
    water.reasons.forEach(function (r) {
      reasons.push(r);
    });
    reasons.push({ key: soil.key, tone: soil.tone, params: { soilKey: farm.soil } });
    reasons.push({ key: ph.key, tone: ph.tone });
    if (crop.perennial) {
      reasons.push({
        key: "r_profit_fruit",
        tone: pr.perAcre > 0 ? "good" : "bad",
        params: { p: pr.perAcre }
      });
      reasons.push({ key: "r_fruit_wait", tone: "warn", params: { y: crop.yearsToIncome } });
    } else {
      reasons.push({
        key: "r_profit_crop",
        tone: pr.perAcre > 0 ? "good" : "bad",
        params: { p: pr.perAcre, price: pr.price }
      });
    }
    if (crop.niche) reasons.push({ key: "r_niche", tone: "warn" });
    if (crop.msp) reasons.push({ key: "r_msp", tone: "good" });
    if (crop.priceVolatile) reasons.push({ key: "r_price_risk", tone: "warn" });

    return {
      id: crop.id,
      nameKey: crop.nameKey,
      type: crop.type,
      score: total,
      verdict: verdict,
      sowMonth: sowMonth,
      monthsAway: away,
      rightNow: away === 0,
      parts: { soil: soil.score, ph: ph.score, water: water.score, profit: Math.round(ps), timing: ts },
      water: {
        shortMonths: water.shortMonths,
        supplyMmDay: water.supply,
        peakMmDay: crop.peakMmDay,
        ratio: water.ratio === null ? null : round1(water.ratio),
        fitAcres: water.fitAcres,
        rainfed: water.rainfed
      },
      profit: pr,
      reasons: reasons
    };
  }

  // best plan among all planting months of this plant
  function evaluate(crop, farm, planMonth) {
    var best = null;
    crop.sowMonths.forEach(function (sm) {
      var r = evaluatePlan(crop, farm, planMonth, sm);
      if (!best || r.score > best.score || (r.score === best.score && r.monthsAway < best.monthsAway)) best = r;
    });
    return best;
  }

  function recommend(farm, planMonth) {
    var out = [];
    KS.crops.list.forEach(function (c) {
      if (c.type !== farm.type) return;
      out.push(evaluate(c, farm, planMonth));
    });
    out.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.id < b.id ? -1 : 1;
    });
    return out;
  }

  KS.engine = {
    WEIGHTS: WEIGHTS,
    FLOW_LPS: FLOW_LPS,
    dryIdx: dryIdx,
    LASTS_IDX: LASTS_IDX,
    monthsAway: monthsAway,
    supplyMmPerDay: supplyMmPerDay,
    soilScore: soilScore,
    phScore: phScore,
    waterScore: waterScore,
    profit: profit,
    evaluatePlan: evaluatePlan,
    evaluate: evaluate,
    recommend: recommend
  };
})();
