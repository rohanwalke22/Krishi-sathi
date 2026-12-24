/* Krishi Sathi - facts about the 5 starting plants.
   Every number has a "src" note:
     CONFIRMED = read from the named source in Dec 2026
     APPROX    = common agriculture-university / ICAR range, NOT checked line by line.
                 Verify with MPKV Rahuri or your KVK before a real farmer relies on it.
   Prices change every week. Update priceNow and priceDate regularly (Day 3+ will pull live mandi prices). */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});

  var CROPS = [
    {
      id: "soybean",
      waterIntervalDays: 12, // APPROX: days between waterings when irrigation is used (soybean is normally rain-fed)
      irrigDepthMm: 40, // APPROX: protective irrigation
      // Growth stages by days since sowing. APPROX (state agriculture university ranges), verify with MPKV / KVK.
      // water: "normal" | "critical" (never let it go dry) | "stop" (stop irrigation, getting ready for harvest)
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 75, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_soy_protective"]] },
        { from: 76, to: 100, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_soy_harvest"]] }
      ],
      type: "crop",
      nameKey: "crop_soybean",
      sowMonths: [6, 7], // Jun-Jul, after the first good monsoon rain
      rainfedMonths: [6, 7],
      durationMonths: 4,
      peakMmDay: 4.5, // APPROX
      efficiency: 0.75, // sprinkler
      soil: { black: 100, red: 70, light: 50 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.0 }, // APPROX
      yieldRainfed: 6, // quintal per acre, APPROX (state average is lower, good farmers get more)
      yieldIrrigated: 7,
      costRainfed: 23000, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 3,805 per quintal (A2+FL) x 6 quintal
      costIrrigated: 25000,
      priceNow: 5708, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 4600, // APPROX: market price in a weak year
      msp: true,
      priceNote: "MSP Rs 5,708 per quintal (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "cotton",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 50, // APPROX
      // Stages by days since sowing, APPROX. MPKV gives 145-210 days depending on variety.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 70, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 71, to: 120, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 121, to: 160, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["dont", "t_no_standing_water"]] },
        { from: 161, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_cotton_pick"]] }
      ],
      type: "crop",
      nameKey: "crop_cotton",
      sowMonths: [6, 7, 3, 4], // Jun-Jul rainfed or irrigated; Mar-Apr summer irrigated. CONFIRMED: MPKV Rahuri
      rainfedMonths: [6, 7],
      durationMonths: 6, // MPKV: 145-210 days depending on variety
      peakMmDay: 6.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 100, red: 70, light: 45 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: 5, // quintal (kapas) per acre. MPKV rainfed 6-16 q/ha; low end used to stay honest
      yieldIrrigated: 8, // MPKV irrigated 8-30 q/ha by variety; conservative value used
      costRainfed: 27000, // APPROX, from PIB cost Rs 5,511 per quintal (A2+FL) x 5
      costIrrigated: 40000, // APPROX
      priceNow: 8267, // CONFIRMED: Kharif MSP 2026-27 medium staple (PIB, 13 May 2026)
      priceLow: 6500, // APPROX
      msp: true,
      priceNote: "MSP Rs 8,267 per quintal, medium staple (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "onion",
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since transplanting, APPROX. Irrigation is normally stopped about 10-15 days before harvest.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_onion_light"], ["do", "t_weed_early"]] },
        { from: 21, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 112, nameKey: "st_bulb", water: "critical", tips: [["do", "t_critical_water"], ["dont", "t_no_standing_water"]] },
        { from: 113, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_onion_harvest"]] }
      ],
      type: "crop",
      nameKey: "crop_onion",
      sowMonths: [11, 12, 1], // rabi transplanting. APPROX
      rainfedMonths: [],
      durationMonths: 5, // APPROX (transplant to harvest about 120-150 days)
      peakMmDay: 5.0, // APPROX (bulb formation)
      efficiency: 0.8,
      soil: { black: 65, red: 90, light: 85 }, // APPROX: heavy black soil holds water and rots bulbs
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null,
      yieldIrrigated: 90, // quintal per acre, APPROX
      costRainfed: null,
      costIrrigated: 110000, // Rs per acre, APPROX (labour heavy)
      priceNow: 1950, // CONFIRMED: Lasalgaon average about Rs 1,950 per quintal (Free Press Journal, 20 Dec 2026)
      priceLow: 1200, // APPROX: 2026 has seen Rs 5,500 and Rs 1,950 within months
      msp: false,
      priceNote: "Lasalgaon about Rs 1,950 per quintal (20 Dec 2026), it was above Rs 5,000 earlier in 2026",
      priceVolatile: true
    },
    {
      id: "pomegranate",
      waterIntervalDays: 3, // APPROX: drip every 2-3 days
      // Fruit trees go by the calendar month, not by days since planting. APPROX.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_even_water"], ["do", "t_mulch"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_pomegranate",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // needs water through May. See dryIdx in engine.js
      peakMmDay: 4.9, // CONFIRMED basis: 66.3 L per tree per day in May (Meshram 2009) x about 300 trees per acre / 4,047 m2
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX (about 10 t/ha, ICAR cites 6 t/ha as economic yield)
      annualCost: 120000, // Rs per acre per year, APPROX
      establishment: 150000, // plants, drip, fencing, APPROX
      priceNow: 8000, // CONFIRMED: Solapur average modal about Rs 8,000 per quintal (NaPanta, 4 Nov 2026)
      priceLow: 5000, // APPROX
      msp: false,
      priceNote: "Solapur average modal about Rs 8,000 per quintal (4 Nov 2026), good grade fetches much more",
      priceVolatile: true
    },
    {
      id: "guava",
      waterIntervalDays: 4, // APPROX
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_guava",
      sowMonths: [7, 8, 2, 3], // APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 7, // needs water through April. APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 2, // APPROX (grafted plants)
      yieldBearing: 60, // quintal per acre once fully bearing, APPROX
      annualCost: 70000, // APPROX
      establishment: 80000, // APPROX
      priceNow: 3050, // CONFIRMED: Pune average modal about Rs 3,050 per quintal (NaPanta, 3 Nov 2026)
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Pune average modal about Rs 3,050 per quintal (3 Nov 2026)",
      priceVolatile: false
    }
  ];

  KS.crops = {
    list: CROPS,
    dataMonth: 11, // 0-based month of the price data (December)
    dataYear: 2026,
    get: function (id) {
      for (var i = 0; i < CROPS.length; i++) {
        if (CROPS[i].id === id) return CROPS[i];
      }
      return null;
    }
  };
})();
