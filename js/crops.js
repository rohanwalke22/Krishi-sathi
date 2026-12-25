/* Krishi Sathi - facts about the 25 plants (5 starting plants, then 10 crops and 6 fruit trees, then 2 crops and 2 fruit trees, added on 25 Dec 2026).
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
    },
    {
      id: "tur",
      waterIntervalDays: 15, // APPROX
      irrigDepthMm: 50, // APPROX
      // Stages by days since sowing, APPROX (medium-duration tur about 150-180 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 90, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 91, to: 130, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 131, to: 170, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 171, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_tur",
      sowMonths: [6, 7], // Jun-Jul, after the first good monsoon rain. APPROX
      rainfedMonths: [6, 7],
      durationMonths: 6, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 100, red: 80, light: 55 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: 4, // quintal per acre, APPROX
      yieldIrrigated: 6,
      costRainfed: 22000, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 5,496 per quintal x 4-6 quintal (13 May 2026)
      costIrrigated: 33000,
      priceNow: 8450, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 6500, // APPROX
      msp: true,
      priceNote: "MSP Rs 8,450 per quintal (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "gram",
      waterIntervalDays: 20, // APPROX
      irrigDepthMm: 50, // APPROX
      // Stages by days since sowing, APPROX. Gram is often grown on stored soil moisture. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 90, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 110, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_gram",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX
      rainfedMonths: [10, 11],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 100, red: 75, light: 60 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 8.0, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 4, // quintal per acre, APPROX
      yieldIrrigated: 7,
      costRainfed: 15000, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 3,751 per quintal x 4-7 quintal (30 Sep 2026)
      costIrrigated: 26000,
      priceNow: 5958, // CONFIRMED: Rabi MSP 2027-28 (PIB, 30 Sep 2026). Market price can be lower.
      priceLow: 4800, // APPROX
      msp: true,
      priceNote: "MSP Rs 5,958 per quintal for the 2027-28 Rabi season (PIB, 30 Sep 2026)",
      priceVolatile: false
    },
    {
      id: "wheat",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 50, // APPROX
      // Stages by days since sowing, APPROX (about 110-125 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 21, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 90, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 115, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 116, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_wheat",
      sowMonths: [11, 12], // Nov-Dec (Rabi). APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.75,
      soil: { black: 90, red: 80, light: 55 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 16,
      costRainfed: null, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 1,264 per quintal x 16 quintal (30 Sep 2026). Wheat needs irrigation.
      costIrrigated: 20000,
      priceNow: 2610, // CONFIRMED: Rabi MSP 2027-28 (PIB, 30 Sep 2026). Market price can be lower.
      priceLow: 2200, // APPROX
      msp: true,
      priceNote: "MSP Rs 2,610 per quintal for the 2027-28 Rabi season (PIB, 30 Sep 2026)",
      priceVolatile: false
    },
    {
      id: "maize",
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing, APPROX (about 100-110 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 70, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 95, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 96, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_maize",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 5.5, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 70 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 14, // quintal per acre, APPROX
      yieldIrrigated: 20,
      costRainfed: 22000, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 1,544 per quintal x 14-20 quintal (13 May 2026)
      costIrrigated: 31000,
      priceNow: 2410, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 1900, // APPROX
      msp: true,
      priceNote: "MSP Rs 2,410 per quintal (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "groundnut",
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing, APPROX (about 100-120 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 85, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 86, to: 110, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["dont", "t_no_standing_water"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_groundnut",
      sowMonths: [6, 7, 1, 2], // Jun-Jul (Kharif) or Jan-Feb (summer, irrigated). APPROX
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: 7, // quintal per acre, APPROX
      yieldIrrigated: 10,
      costRainfed: 35000, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 5,011 per quintal x 7-10 quintal (13 May 2026)
      costIrrigated: 50000,
      priceNow: 7517, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 6000, // APPROX
      msp: true,
      priceNote: "MSP Rs 7,517 per quintal of pods (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "jowar",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing, APPROX (about 100-115 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 70, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 95, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 96, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_jowar",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX. Rabi jowar is not included.
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.75,
      soil: { black: 100, red: 85, light: 65 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 8.0, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 8, // quintal per acre, APPROX
      yieldIrrigated: 12,
      costRainfed: 21500, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 2,682 per quintal x 8-12 quintal (13 May 2026)
      costIrrigated: 32000,
      priceNow: 4023, // CONFIRMED: Kharif MSP 2026-27, hybrid (PIB, 13 May 2026). Market price can be lower.
      priceLow: 3300, // APPROX
      msp: true,
      priceNote: "MSP Rs 4,023 per quintal, hybrid jowar (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "sugarcane",
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 60, // APPROX
      // Stages by days since planting, APPROX (12-month crop). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 35, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 36, to: 120, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 121, to: 270, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_even_water"]] },
        { from: 271, to: 330, nameKey: "st_fill", water: "normal", tips: [["do", "t_scout"]] },
        { from: 331, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_sugarcane",
      sowMonths: [1, 2, 3, 7, 8, 10, 11], // Jan-Mar (pre-seasonal / suru), Jul-Aug (adsali), Oct-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 12, // APPROX
      peakMmDay: 6.5, // APPROX
      efficiency: 0.9,
      soil: { black: 100, red: 75, light: 50 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 350,
      costRainfed: null, // Rs per acre. APPROX: about Rs 90,000 per acre, includes family labour. Not checked against a published cost.
      costIrrigated: 90000,
      priceNow: 365, // CONFIRMED: FRP 2026-27 (Cabinet, May 2026). Headline figure, page not read line by line.
      priceLow: 300, // APPROX
      msp: true,
      priceNote: "FRP Rs 365 per quintal for 2026-27 (Cabinet, May 2026). The price paid also depends on the sugar recovery of your factory.",
      priceVolatile: false
    },
    {
      id: "tomato",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since transplanting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 110, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_even_water"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "crop",
      nameKey: "crop_tomato",
      sowMonths: [6, 7, 10, 11], // Transplanting Jun-Jul or Oct-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 5.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 100,
      costRainfed: null, // Rs per acre. APPROX: staking, labour and drip. Not checked against a published cost.
      costIrrigated: 120000,
      priceNow: 1000, // CONFIRMED: Khed mandi modal price 18 Nov 2026 (NaPanta). One market only, very volatile.
      priceLow: 500, // APPROX
      msp: false,
      priceNote: "Khed mandi modal Rs 1,000 per quintal (18 Nov 2026). Tomato prices swing from Rs 500 to Rs 4,000 or more in a year.",
      priceVolatile: true
    },
    {
      id: "chilli",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since transplanting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 150, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 151, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "crop",
      nameKey: "crop_chilli",
      sowMonths: [6, 7, 10, 11], // Transplanting Jun-Jul or Oct-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 6, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 90000,
      priceNow: 3000, // APPROX: rough green chilli price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough green chilli price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceVolatile: true
    },
    {
      id: "brinjal",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since transplanting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 150, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 151, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "crop",
      nameKey: "crop_brinjal",
      sowMonths: [6, 7, 10, 11, 2], // Transplanting Jun-Jul, Oct-Nov or Feb. APPROX
      rainfedMonths: [],
      durationMonths: 6, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 80, red: 95, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 90,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 80000,
      priceNow: 1800, // APPROX: rough brinjal price, not looked up. Check your mandi.
      priceLow: 900, // APPROX
      msp: false,
      priceNote: "Rough brinjal price, about Rs 1,800 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceVolatile: true
    },
    {
      id: "banana",
      waterIntervalDays: 3, // APPROX
      // Fruit trees go by the calendar month. APPROX.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_banana",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 6.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 85, red: 90, light: 70 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.0 }, // APPROX
      yearsToIncome: 1, // APPROX
      yieldBearing: 200, // quintal per acre once fully bearing, APPROX
      annualCost: 150000, // Rs per acre per year, APPROX
      establishment: 90000, // APPROX
      priceNow: 1500, // APPROX: rough price, not looked up
      priceLow: 900, // APPROX
      msp: false,
      priceNote: "Rough farm-gate price, about Rs 1,500 per quintal. Not checked against a mandi. Check your market.",
      priceVolatile: true
    },
    {
      id: "mango",
      waterIntervalDays: 5, // APPROX
      // Fruit trees go by the calendar month. APPROX.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_mango",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 25, // quintal per acre once fully bearing, APPROX
      annualCost: 40000, // Rs per acre per year, APPROX
      establishment: 70000, // APPROX
      priceNow: 5000, // APPROX: rough price. Pune Hapus modal was Rs 6,500 on 19 Dec 2025 (NaPanta, old)
      priceLow: 3000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Hapus was Rs 6,500 at Pune (19 Dec 2025, older data). Price depends a lot on variety and season.",
      priceVolatile: true
    },
    {
      id: "papaya",
      waterIntervalDays: 3, // APPROX
      // Fruit trees go by the calendar month. APPROX.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_papaya",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yearsToIncome: 1, // APPROX
      yieldBearing: 150, // quintal per acre once fully bearing, APPROX
      annualCost: 100000, // Rs per acre per year, APPROX
      establishment: 60000, // APPROX
      priceNow: 1500, // APPROX: rough price, not looked up
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi. Check your market.",
      priceVolatile: true
    },
    {
      id: "grapes",
      waterIntervalDays: 4, // APPROX
      // Fruit trees go by the calendar month. APPROX.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_grapes",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 7, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.0 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 80, // quintal per acre once fully bearing, APPROX
      annualCost: 250000, // Rs per acre per year, APPROX
      establishment: 400000, // APPROX
      priceNow: 5000, // APPROX: rough price. Pune average was Rs 11,500 on 4 Nov 2025 (NaPanta, old, market not farm-gate)
      priceLow: 3000, // APPROX
      msp: false,
      priceNote: "Rough farm-gate price, about Rs 5,000 per quintal. Pune market showed Rs 11,500 (4 Nov 2025, older data). Grapes need a trellis and skilled care.",
      priceVolatile: true
    },
    {
      id: "custardapple",
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_custardapple",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 65, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 25, // quintal per acre once fully bearing, APPROX
      annualCost: 35000, // Rs per acre per year, APPROX
      establishment: 50000, // APPROX
      priceNow: 5000, // APPROX: rough price, not looked up
      priceLow: 3000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Not checked against a mandi. Check your market.",
      priceVolatile: true
    },
    {
      id: "lemon",
      waterIntervalDays: 4, // APPROX
      // Fruit trees go by the calendar month. APPROX.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_lemon",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 65, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 60000, // Rs per acre per year, APPROX
      establishment: 70000, // APPROX
      priceNow: 3500, // APPROX: rough price, not looked up
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Lemon prices swing a lot between seasons. Check your market.",
      priceVolatile: true
    },
    {
      id: "bajra",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing, APPROX (about 80-95 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 65, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 66, to: 85, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 86, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_bajra",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 70, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: 6, // quintal per acre, APPROX
      yieldIrrigated: 9,
      costRainfed: 11000, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 1,858 per quintal x 6-9 quintal (13 May 2026)
      costIrrigated: 17000,
      priceNow: 2900, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 2300, // APPROX
      msp: true,
      priceNote: "MSP Rs 2,900 per quintal (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "turmeric",
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since planting, APPROX (about 7-9 months). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 45, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 46, to: 120, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 121, to: 240, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["dont", "t_no_standing_water"]] },
        { from: 241, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_turmeric",
      sowMonths: [5, 6], // May-Jun, rhizomes planted with the first rains. APPROX
      rainfedMonths: [],
      durationMonths: 9, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 70, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 20,
      costRainfed: null, // Rs per acre. APPROX: seed rhizomes are a big cost. Not checked against a published cost. Yield is dry turmeric.
      costIrrigated: 120000,
      priceNow: 12000, // APPROX: rough dry turmeric price, not looked up. Check your mandi.
      priceLow: 7000, // APPROX
      msp: false,
      priceNote: "Rough price of dry turmeric, about Rs 12,000 per quintal. Not checked against a mandi. It changes a lot from year to year, check Sangli or your market.",
      priceVolatile: true
    },
    {
      id: "orange",
      waterIntervalDays: 5, // APPROX
      // Fruit trees go by the calendar month. APPROX. Nagpur mandarin / orange. Heavy black soil with poor drainage is risky.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_orange",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 65, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 60000, // Rs per acre per year, APPROX
      establishment: 80000, // APPROX
      priceNow: 3500, // APPROX: rough price, not looked up
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Not checked against a mandi. Check your market.",
      priceVolatile: true
    },
    {
      id: "pineapple",
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. A crop of about 15-18 months, treated here like a fruit plant.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_pineapple",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 5.0, idealHi: 6.0, okLo: 4.5, okHi: 6.5 }, // APPROX
      yearsToIncome: 2, // APPROX
      yieldBearing: 120, // quintal per acre once fully bearing, APPROX
      annualCost: 120000, // Rs per acre per year, APPROX
      establishment: 100000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi. Pineapple grows best in the Konkan with acidic, well-drained soil.",
      priceVolatile: true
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
