/* Krishi Sathi - facts about the 239 plants (5 starting plants, then more added on 25-26 Dec 2026).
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
      type: "vegetable",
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
      type: "vegetable",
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
      priceRough: true, // price not confirmed: ranking uses the low price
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
      type: "vegetable",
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
      priceRough: true, // price not confirmed: ranking uses the low price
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
      priceRough: true, // price not confirmed: ranking uses the low price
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
      priceRough: true, // price not confirmed: ranking uses the low price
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
      priceRough: true, // price not confirmed: ranking uses the low price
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
      priceRough: true, // price not confirmed: ranking uses the low price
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
      priceRough: true, // price not confirmed: ranking uses the low price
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
      priceRough: true, // price not confirmed: ranking uses the low price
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
      priceRough: true, // price not confirmed: ranking uses the low price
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
      priceRough: true, // price not confirmed: ranking uses the low price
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
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "moong",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing, APPROX (about 60-75 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 55, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 70, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_moong",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 90, red: 85, light: 65 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 2.5, // quintal per acre, APPROX
      yieldIrrigated: 4,
      costRainfed: 13500, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 5,438 per quintal x 2.5-4 quintal (13 May 2026)
      costIrrigated: 22000,
      priceNow: 8780, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 6500, // APPROX
      msp: true,
      priceNote: "MSP Rs 8,780 per quintal (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "urad",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing, APPROX (about 60-75 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 55, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 70, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_urad",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 100, red: 80, light: 60 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.0 }, // APPROX
      yieldRainfed: 2.5, // quintal per acre, APPROX
      yieldIrrigated: 4,
      costRainfed: 13500, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 5,418 per quintal x 2.5-4 quintal (13 May 2026)
      costIrrigated: 21500,
      priceNow: 8200, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 6000, // APPROX
      msp: true,
      priceNote: "MSP Rs 8,200 per quintal (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "paddy",
      waterIntervalDays: 3, // APPROX
      irrigDepthMm: 50, // APPROX
      // Stages by days after transplanting, APPROX (about 120-130 days). Paddy likes standing water in the field, so the 'no standing water' tip is not used. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 70, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 71, to: 100, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 125, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 126, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_paddy",
      sowMonths: [6, 7], // Jun-Jul, nursery then transplanting. APPROX
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 6.5, // APPROX
      efficiency: 0.7,
      soil: { black: 80, red: 75, light: 40 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.0, okHi: 8.0 }, // APPROX
      yieldRainfed: 12, // quintal per acre, APPROX
      yieldIrrigated: 20,
      costRainfed: 19500, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 1,627 per quintal x yield (PIB, 13 May 2026)
      costIrrigated: 32500,
      priceNow: 2441, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 2000, // APPROX
      msp: true,
      priceNote: "MSP Rs 2,441 per quintal, common paddy (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "ragi",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing, APPROX (about 100-115 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 85, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 86, to: 105, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 106, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_ragi",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 50, red: 100, light: 80 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.5, okLo: 5.0, okHi: 8.0 }, // APPROX
      yieldRainfed: 5, // quintal per acre, APPROX
      yieldIrrigated: 8,
      costRainfed: 17500, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 3,470 per quintal x yield (PIB, 13 May 2026)
      costIrrigated: 28000,
      priceNow: 5205, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 4200, // APPROX
      msp: true,
      priceNote: "MSP Rs 5,205 per quintal (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "sunflower",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing, APPROX (about 90-105 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 55, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 56, to: 80, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 100, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_sunflower",
      sowMonths: [6, 7, 10], // Jun-Jul (Kharif) or Oct (Rabi). APPROX
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.75,
      soil: { black: 100, red: 85, light: 60 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: 4, // quintal per acre, APPROX
      yieldIrrigated: 7,
      costRainfed: 22000, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 5,562 per quintal x yield (PIB, 13 May 2026)
      costIrrigated: 39000,
      priceNow: 8343, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 6000, // APPROX
      msp: true,
      priceNote: "MSP Rs 8,343 per quintal (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "sesame",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing, APPROX (about 75-90 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 55, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 75, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 76, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_sesame",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 70, red: 90, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 1.5, // quintal per acre, APPROX
      yieldIrrigated: 3,
      costRainfed: 10500, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 6,897 per quintal x yield (PIB, 13 May 2026)
      costIrrigated: 20500,
      priceNow: 10346, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 8000, // APPROX
      msp: true,
      priceNote: "MSP Rs 10,346 per quintal (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "safflower",
      waterIntervalDays: 20, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing, APPROX (about 120-140 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 31, to: 75, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 76, to: 110, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 135, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 136, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_safflower",
      sowMonths: [10, 11], // Oct-Nov (Rabi), on stored soil moisture. APPROX
      rainfedMonths: [10, 11],
      durationMonths: 5, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 100, red: 70, light: 50 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: 3, // quintal per acre, APPROX
      yieldIrrigated: 5,
      costRainfed: 14500, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 4,810 per quintal x yield (PIB, 30 Sep 2026)
      costIrrigated: 24000,
      priceNow: 7215, // CONFIRMED: Rabi MSP 2027-28 (PIB, 30 Sep 2026). Market price can be lower.
      priceLow: 5500, // APPROX
      msp: true,
      priceNote: "MSP Rs 7,215 per quintal for the 2027-28 Rabi season (PIB, 30 Sep 2026)",
      priceVolatile: false
    },
    {
      id: "mustard",
      waterIntervalDays: 15, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing, APPROX (about 100-120 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 55, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 56, to: 80, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 105, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 106, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_mustard",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 85, light: 70 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 6,
      costRainfed: null, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 3,367 per quintal x yield (PIB, 30 Sep 2026)
      costIrrigated: 20000,
      priceNow: 6613, // CONFIRMED: Rabi MSP 2027-28 (PIB, 30 Sep 2026). Market price can be lower.
      priceLow: 5000, // APPROX
      msp: true,
      priceNote: "MSP Rs 6,613 per quintal, rapeseed and mustard, for the 2027-28 Rabi season (PIB, 30 Sep 2026)",
      priceVolatile: false
    },
    {
      id: "ginger",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK. Fresh ginger, about 8 months.
      stages: [
        { from: 0, to: 45, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 46, to: 150, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 151, to: 210, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["dont", "t_no_standing_water"]] },
        { from: 211, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_ginger",
      sowMonths: [5, 6], // May-Jun, rhizomes planted with the first rains. APPROX
      rainfedMonths: [],
      durationMonths: 8, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 80, red: 95, light: 85 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 250000,
      priceNow: 4000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Seed rhizomes are a big cost.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "garlic",
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 31, to: 90, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 91, to: 130, nameKey: "st_bulb", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 131, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_garlic",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 70, red: 95, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 100000,
      priceNow: 8000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 3500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Garlic prices can move from Rs 3,000 to Rs 30,000 in a few years.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "okra",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 120, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 121, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_okra",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 50,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 70000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "potato",
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 26, to: 55, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 56, to: 90, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_potato",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 70, red: 90, light: 85 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 80,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 90000,
      priceNow: 1800, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,800 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "cabbage",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 90, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_cabbage",
      sowMonths: [7, 8, 10, 11], // Jul-Aug or Oct-Nov, transplanted. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 80, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 100,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 80000,
      priceNow: 1000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 400, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "cauliflower",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 90, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_cauliflower",
      sowMonths: [7, 8, 9, 10], // Jul-Oct, transplanted. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 80,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 80000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 600, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "cucumber",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 16, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 80, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_cucumber",
      sowMonths: [6, 7, 2, 3, 10], // Jun-Jul, Oct or Feb-Mar. APPROX
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 70, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 700, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "bittergourd",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 110, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_bittergourd",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 70000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "bottlegourd",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 110, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_bottlegourd",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 1200, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 600, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,200 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "clusterbean",
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 16, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 80, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_clusterbean",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 25,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 40000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "peas",
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 90, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_peas",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX. Green pods.
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 80, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 25,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 50000,
      priceNow: 3500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "carrot",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 100, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_carrot",
      sowMonths: [8, 9, 10, 11], // Aug-Nov. APPROX. Needs loose soil.
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 50, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 80,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 70000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "radish",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 30, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 31, to: 50, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 51, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_radish",
      sowMonths: [8, 9, 10, 11, 1, 2], // Aug-Feb. APPROX
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 60, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 30000,
      priceNow: 1000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "spinach",
      waterIntervalDays: 4, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 9999, nameKey: "st_veg", water: "critical", tips: [["do", "t_weed_early"], ["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_spinach",
      sowMonths: [7, 8, 9, 10, 11, 12, 1, 2], // Jul-Feb. APPROX. Leafy crop, cut several times.
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 80, red: 90, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 25000,
      priceNow: 1000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "methi",
      waterIntervalDays: 4, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 9999, nameKey: "st_veg", water: "critical", tips: [["do", "t_weed_early"], ["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_methi",
      sowMonths: [8, 9, 10, 11, 12, 1], // Aug-Jan. APPROX. Leafy crop.
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 80, red: 90, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 20000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 700, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "coriander",
      waterIntervalDays: 4, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 9999, nameKey: "st_veg", water: "critical", tips: [["do", "t_weed_early"], ["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_coriander",
      sowMonths: [8, 9, 10, 11, 12, 1], // Aug-Jan. APPROX. Leaves.
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 80, red: 90, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 25000,
      priceNow: 2000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "watermelon",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 90, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_watermelon",
      sowMonths: [1, 2, 3], // Jan-Mar. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 50, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 100,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 1000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "muskmelon",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 75, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 76, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_muskmelon",
      sowMonths: [1, 2, 3], // Jan-Mar. APPROX
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 50, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 50000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 700, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "sapota",
      waterIntervalDays: 7, // APPROX
      // Fruit trees go by the calendar month. APPROX. Chikoo. Hardy.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_sapota",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 65, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 8.0, okLo: 5.5, okHi: 8.5 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 60, // quintal per acre once fully bearing, APPROX
      annualCost: 40000, // Rs per acre per year, APPROX
      establishment: 60000, // APPROX
      priceNow: 3000, // APPROX: rough price, not looked up
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "jackfruit",
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Needs well-drained soil.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_jackfruit",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 60, // quintal per acre once fully bearing, APPROX
      annualCost: 25000, // Rs per acre per year, APPROX
      establishment: 50000, // APPROX
      priceNow: 2000, // APPROX: rough price, not looked up
      priceLow: 1000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "cashew",
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Raw nuts.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_cashew",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 50, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 5.0, idealHi: 6.5, okLo: 4.5, okHi: 7.5 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 4, // quintal per acre once fully bearing, APPROX
      annualCost: 25000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 11000, // APPROX: rough price, not looked up
      priceLow: 8000, // APPROX
      msp: false,
      priceNote: "Rough price of raw cashew nut, about Rs 11,000 per quintal. Not checked against a mandi. Cashew grows best on the Konkan coast and laterite soils.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "fig",
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Anjeer. Pune and Purandar area.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_fig",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 65, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 2, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 80000, // Rs per acre per year, APPROX
      establishment: 90000, // APPROX
      priceNow: 6000, // APPROX: rough price, not looked up
      priceLow: 3000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "amla",
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Hardy, takes poor and salty soil.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_amla",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.5, okLo: 5.5, okHi: 9.0 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 50, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 1800, // APPROX: rough price, not looked up
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,800 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "ber",
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Very drought hardy.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_ber",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.5, okLo: 6.0, okHi: 9.0 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 2000, // APPROX: rough price, not looked up
      priceLow: 1000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "dragonfruit",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Needs poles.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_dragonfruit",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 50, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 2, // APPROX
      yieldBearing: 60, // quintal per acre once fully bearing, APPROX
      annualCost: 100000, // Rs per acre per year, APPROX
      establishment: 300000, // APPROX
      priceNow: 8000, // APPROX: rough price, not looked up
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Needs poles and a frame, so the starting cost is high.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "mosambi",
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Sweet lime.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_mosambi",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 65, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 50, // quintal per acre once fully bearing, APPROX
      annualCost: 60000, // Rs per acre per year, APPROX
      establishment: 80000, // APPROX
      priceNow: 3000, // APPROX: rough price, not looked up
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "rabijowar",
      waterIntervalDays: 20, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing, APPROX (about 110-130 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 65, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 66, to: 95, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 96, to: 125, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 126, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_rabijowar",
      sowMonths: [10, 11], // Oct-Nov (Rabi), on stored soil moisture, very common on black soil. APPROX
      rainfedMonths: [10],
      durationMonths: 5, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 100, red: 50, light: 40 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: 5, // quintal per acre, APPROX
      yieldIrrigated: 8,
      costRainfed: 13500, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 2,715 per quintal x yield (cost worked out from the 50% margin, APPROX)
      costIrrigated: 21500,
      priceNow: 4073, // CONFIRMED: Kharif MSP 2026-27 for maldandi jowar (PIB, 13 May 2026). The cost per quintal is not shown for maldandi, so it is worked out from the 50% margin. Market price can be lower.
      priceLow: 3200, // APPROX
      msp: true,
      priceNote: "MSP Rs 4,073 per quintal, maldandi jowar (PIB, 13 May 2026). Rabi jowar is sold at this MSP.",
      priceVolatile: false
    },
    {
      id: "masur",
      waterIntervalDays: 18, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing, APPROX (about 100-115 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 85, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 86, to: 105, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 106, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_masur",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 70 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 4,
      costRainfed: null, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 3,854 per quintal x yield (PIB, 30 Sep 2026)
      costIrrigated: 15500,
      priceNow: 7390, // CONFIRMED: Rabi MSP 2027-28 (PIB, 30 Sep 2026). Market price can be lower.
      priceLow: 5800, // APPROX
      msp: true,
      priceNote: "MSP Rs 7,390 per quintal for the 2027-28 Rabi season (PIB, 30 Sep 2026)",
      priceVolatile: false
    },
    {
      id: "barley",
      waterIntervalDays: 15, // APPROX
      irrigDepthMm: 50, // APPROX
      // Stages by days since sowing, APPROX (about 110-125 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 90, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 115, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 116, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_barley",
      sowMonths: [11, 12], // Nov-Dec (Rabi). APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 85, light: 70 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 12,
      costRainfed: null, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 1,447 per quintal x yield (PIB, 30 Sep 2026)
      costIrrigated: 17500,
      priceNow: 2286, // CONFIRMED: Rabi MSP 2027-28 (PIB, 30 Sep 2026). Market price can be lower.
      priceLow: 1900, // APPROX
      msp: true,
      priceNote: "MSP Rs 2,286 per quintal for the 2027-28 Rabi season (PIB, 30 Sep 2026)",
      priceVolatile: false
    },
    {
      id: "niger",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing, APPROX (about 95-110 days). Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 55, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 56, to: 75, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 76, to: 95, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 96, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_niger",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yieldRainfed: 1.5, // quintal per acre, APPROX
      yieldIrrigated: 2.5,
      costRainfed: 10000, // Rs per acre. CONFIRMED basis: PIB cost of production Rs 6,701 per quintal x yield (PIB, 13 May 2026)
      costIrrigated: 17000,
      priceNow: 10052, // CONFIRMED: Kharif MSP 2026-27 (PIB, 13 May 2026). Market price can be lower.
      priceLow: 8000, // APPROX
      msp: true,
      priceNote: "MSP Rs 10,052 per quintal (PIB, 13 May 2026)",
      priceVolatile: false
    },
    {
      id: "cowpea",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 55, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 70, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_cowpea",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (chavli, dry grain)
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 70, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 2.5, // quintal per acre, APPROX
      yieldIrrigated: 4,
      costRainfed: 12000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 18000,
      priceNow: 6000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "horsegram",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 60, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 61, to: 80, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_horsegram",
      sowMonths: [7, 8, 9], // Jul-Sep, late monsoon, on poor soil. APPROX (kulthi)
      rainfedMonths: [7, 8],
      durationMonths: 4, // APPROX
      peakMmDay: 2.5, // APPROX
      efficiency: 0.75,
      soil: { black: 70, red: 100, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 8.0, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 2, // quintal per acre, APPROX
      yieldIrrigated: 3,
      costRainfed: 9000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 12000,
      priceNow: 5500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "corianderseed",
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 55, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 56, to: 80, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 105, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 106, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_corianderseed",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (dhane, dry seed)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 5,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 30000,
      priceNow: 7500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 5000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 7,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "rala",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 55, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 75, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 76, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_rala",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (foxtail millet)
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 3, // quintal per acre, APPROX
      yieldIrrigated: 4.5,
      costRainfed: 12000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 16000,
      priceNow: 4500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 3500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "sava",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 65, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 66, to: 90, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_sava",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (little millet)
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 2.5, // quintal per acre, APPROX
      yieldIrrigated: 4,
      costRainfed: 10000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 14000,
      priceNow: 4000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 3000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "castor",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 35, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 36, to: 90, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 91, to: 150, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 151, to: 200, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 201, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_castor",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (erand)
      rainfedMonths: [6, 7],
      durationMonths: 6, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 95, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 3, // quintal per acre, APPROX
      yieldIrrigated: 6,
      costRainfed: 14000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 24000,
      priceNow: 6000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "capsicum",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 150, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 151, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_capsicum",
      sowMonths: [7, 8, 10, 11], // Jul-Aug or Oct-Nov, transplanted. APPROX
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 70, red: 95, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 80,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 150000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "frenchbean",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 16, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 80, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_frenchbean",
      sowMonths: [6, 7, 10, 11, 2], // Jun-Jul, Oct-Nov or Feb. APPROX (ghevda, green pods)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 90, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 40000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "pumpkin",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 110, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_pumpkin",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 100,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 50000,
      priceNow: 1200, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 600, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,200 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "ridgegourd",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 110, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_ridgegourd",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (dodka)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 50,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 2000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "snakegourd",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 110, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_snakegourd",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (padwal)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 1800, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 900, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,800 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "ashgourd",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 130, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 131, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_ashgourd",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (kohla)
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 80,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 50000,
      priceNow: 1000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "beetroot",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 16, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 80, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_beetroot",
      sowMonths: [8, 9, 10, 11], // Aug-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 60, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 50000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "sweetcorn",
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 75, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 76, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_sweetcorn",
      sowMonths: [6, 7, 10, 11, 2], // Jun-Jul, Oct-Nov or Feb. APPROX (fresh cobs)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 80, red: 90, light: 75 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 40000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "sweetpotato",
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 100, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_sweetpotato",
      sowMonths: [6, 7, 8, 10, 11], // Jun-Aug or Oct-Nov. APPROX (ratale)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 40, red: 95, light: 100 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 40000,
      priceNow: 2000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "colocasia",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 40, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 41, to: 110, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 111, to: 170, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 171, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_colocasia",
      sowMonths: [4, 5, 6], // Apr-Jun, before the monsoon. APPROX (arbi)
      rainfedMonths: [],
      durationMonths: 6, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 60, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "jamun",
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Hardy.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_jamun",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.5 }, // APPROX
      yearsToIncome: 6, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 25000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 4000, // APPROX: rough price, not looked up
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "tamarind",
      waterIntervalDays: 12, // APPROX
      // Fruit trees go by the calendar month. APPROX. Slow to bear.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_tamarind",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 8.0, okLo: 5.5, okHi: 8.5 }, // APPROX
      yearsToIncome: 7, // APPROX
      yieldBearing: 25, // quintal per acre once fully bearing, APPROX
      annualCost: 15000, // Rs per acre per year, APPROX
      establishment: 35000, // APPROX
      priceNow: 6000, // APPROX: rough price, not looked up
      priceLow: 3500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "kokum",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Konkan.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_kokum",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 5.0, idealHi: 6.5, okLo: 4.5, okHi: 7.0 }, // APPROX
      yearsToIncome: 8, // APPROX
      yieldBearing: 12, // quintal per acre once fully bearing, APPROX
      annualCost: 15000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 8000, // APPROX: rough price, not looked up
      priceLow: 5000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Grows mainly on the Konkan coast.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "strawberry",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      // Fruit trees go by the calendar month. APPROX. Mahabaleshwar type climate. Replanted every year.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_strawberry",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 90, light: 95 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.0 }, // APPROX
      yearsToIncome: 1, // APPROX
      yieldBearing: 60, // quintal per acre once fully bearing, APPROX
      annualCost: 350000, // Rs per acre per year, APPROX
      establishment: 0, // APPROX
      priceNow: 12000, // APPROX: rough price, not looked up
      priceLow: 7000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 12,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Needs a cool climate like Mahabaleshwar and is planted again each year, so the yearly cost is high.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "bael",
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Very hardy.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_bael",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.5, okLo: 5.5, okHi: 9.0 }, // APPROX
      yearsToIncome: 6, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 15000, // Rs per acre per year, APPROX
      establishment: 30000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "karonda",
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Hardy, used for pickles.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_karonda",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.5, okLo: 6.0, okHi: 9.0 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 15, // quintal per acre once fully bearing, APPROX
      annualCost: 15000, // Rs per acre per year, APPROX
      establishment: 25000, // APPROX
      priceNow: 4000, // APPROX: rough price, not looked up
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "phalsa",
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Small shrub, short harvest.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_phalsa",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.5, okLo: 6.0, okHi: 9.0 }, // APPROX
      yearsToIncome: 2, // APPROX
      yieldBearing: 15, // quintal per acre once fully bearing, APPROX
      annualCost: 20000, // Rs per acre per year, APPROX
      establishment: 25000, // APPROX
      priceNow: 5000, // APPROX: rough price, not looked up
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "avocado",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Hill climate.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_avocado",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 50, red: 95, light: 85 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 50000, // Rs per acre per year, APPROX
      establishment: 80000, // APPROX
      priceNow: 8000, // APPROX: rough price, not looked up
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Grows in cool hill areas, not on the plains.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "arecanut",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      // Fruit trees go by the calendar month. APPROX. Konkan. Dry nuts.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_arecanut",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 50, red: 95, light: 80 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yearsToIncome: 7, // APPROX
      yieldBearing: 6, // quintal per acre once fully bearing, APPROX
      annualCost: 40000, // Rs per acre per year, APPROX
      establishment: 70000, // APPROX
      priceNow: 40000, // APPROX: rough price, not looked up
      priceLow: 30000, // APPROX
      msp: false,
      priceNote: "Rough price of dry arecanut, about Rs 40,000 per quintal. Not checked against a mandi. Arecanut grows mainly on the Konkan coast and needs a lot of water.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "pomelo",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Like a large citrus.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_pomelo",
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
      annualCost: 40000, // Rs per acre per year, APPROX
      establishment: 60000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "cumin",
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 55, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 56, to: 80, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 100, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_cumin",
      sowMonths: [11], // Nov (Rabi). APPROX (jeera, dry seed, a risky crop in cloudy or humid weather)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 70, red: 90, light: 85 }, // APPROX
      ph: { idealLo: 7.0, idealHi: 8.5, okLo: 6.5, okHi: 9.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 3.5,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 25000,
      priceNow: 25000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 15000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 25,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "fenugreekseed",
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 70, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 90, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_fenugreekseed",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (methi, dry seed)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 5,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 15000,
      priceNow: 6000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "fennel",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 35, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 36, to: 80, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 81, to: 110, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 140, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 141, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_fennel",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (badishep)
      rainfedMonths: [],
      durationMonths: 6, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 70, red: 90, light: 85 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 6,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 25000,
      priceNow: 9000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 6000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 9,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "ajwain",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 65, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 66, to: 95, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 96, to: 125, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 126, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_ajwain",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (omam)
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 3,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 20000,
      priceNow: 12000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 8000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 12,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "rajma",
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 60, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 61, to: 85, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 86, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_rajma",
      sowMonths: [6, 7, 10, 11], // Jun-Jul or Oct-Nov. APPROX (kidney bean, dry grain)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 3, // quintal per acre, APPROX
      yieldIrrigated: 5,
      costRainfed: 10000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 15000,
      priceNow: 9000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 6000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 9,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "dolichos",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 70, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 100, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_dolichos",
      sowMonths: [6, 7, 9, 10], // Jun-Jul or Sep-Oct. APPROX (val, dry grain)
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 2.5, // quintal per acre, APPROX
      yieldIrrigated: 4,
      costRainfed: 8000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 11000,
      priceNow: 6500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "fieldpea",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 55, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 56, to: 75, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 76, to: 100, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_fieldpea",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (dry peas, matar)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 6,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 14000,
      priceNow: 5500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "mothbean",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 55, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 75, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 76, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_mothbean",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (matki)
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 2.5, // APPROX
      efficiency: 0.75,
      soil: { black: 50, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 9.0 }, // APPROX
      yieldRainfed: 1.5, // quintal per acre, APPROX
      yieldIrrigated: 2.5,
      costRainfed: 6000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 8000,
      priceNow: 7500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 5500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 7,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "guar",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 65, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 66, to: 90, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_guar",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (guar seed)
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 7.0, idealHi: 8.5, okLo: 6.5, okHi: 9.0 }, // APPROX
      yieldRainfed: 3, // quintal per acre, APPROX
      yieldIrrigated: 5,
      costRainfed: 7000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 10000,
      priceNow: 5500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "linseed",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 85, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 86, to: 110, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_linseed",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (javas)
      rainfedMonths: [10],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 2, // quintal per acre, APPROX
      yieldIrrigated: 3.5,
      costRainfed: 8000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 11000,
      priceNow: 7500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 5500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 7,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "kodo",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 60, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 61, to: 80, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_kodo",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (kodra, little known millet)
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 3, // quintal per acre, APPROX
      yieldIrrigated: 4.5,
      costRainfed: 7000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 9000,
      priceNow: 3500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "barnyard",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 50, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 51, to: 70, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_barnyard",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (bhagar, fasting millet)
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 4, // quintal per acre, APPROX
      yieldIrrigated: 6,
      costRainfed: 7000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 9000,
      priceNow: 3500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "proso",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 50, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 51, to: 65, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 66, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_proso",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (vari, common millet)
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 3, // quintal per acre, APPROX
      yieldIrrigated: 5,
      costRainfed: 6500, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 8500,
      priceNow: 3500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "rajgira",
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 70, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 95, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 96, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_rajgira",
      sowMonths: [6, 7, 10, 11], // Jun-Jul or Oct-Nov. APPROX (amaranth grain)
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 3, // quintal per acre, APPROX
      yieldIrrigated: 5,
      costRainfed: 8000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 12000,
      priceNow: 7000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 5000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 7,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "sorghumfodder",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 60, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 61, to: 75, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 76, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_sorghumfodder",
      sowMonths: [6, 7, 3, 4], // Jun-Jul or Mar-Apr. APPROX (green fodder for cattle, sold per quintal green)
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 8.0, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 80, // quintal per acre, APPROX
      yieldIrrigated: 200,
      costRainfed: 8000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 14000,
      priceNow: 250, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 180, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 250 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Fodder is mostly sold to dairy farmers nearby.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "maizefodder",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 55, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 70, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_maizefodder",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (green fodder)
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 5.5, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 80, // quintal per acre, APPROX
      yieldIrrigated: 180,
      costRainfed: 9000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 15000,
      priceNow: 250, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 180, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 250 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Fodder is mostly sold to dairy farmers nearby.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "berseem",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 80, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 120, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 121, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_berseem",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (green fodder, cut many times)
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 300,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 20000,
      priceNow: 250, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 180, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 250 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Fodder is mostly sold to dairy farmers nearby.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "oats",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 30, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 31, to: 50, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 51, to: 75, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 76, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_oats",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (green fodder, jai)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 120,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 12000,
      priceNow: 250, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 180, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 250 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Fodder is mostly sold to dairy farmers nearby.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "quinoa",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 55, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 56, to: 80, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 100, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_quinoa",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (a new crop here, the market is small)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 4,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 15000,
      priceNow: 8000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "buckwheat",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 60, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 61, to: 80, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_buckwheat",
      sowMonths: [9, 10], // Sep-Oct. APPROX (kuttu, fasting flour, mainly a hill crop)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 70, red: 90, light: 85 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 3,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 10000,
      priceNow: 6000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "ambadi",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 90, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 120, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 121, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_ambadi",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (kenaf, fibre)
      rainfedMonths: [6, 7],
      durationMonths: 5, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.0, okHi: 8.0 }, // APPROX
      yieldRainfed: 4, // quintal per acre, APPROX
      yieldIrrigated: 6,
      costRainfed: 9000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 12000,
      priceNow: 5000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 3500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "sweetsorghum",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 80, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 110, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_sweetsorghum",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (stalks, sold per quintal)
      rainfedMonths: [6, 7],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 8.0, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 120, // quintal per acre, APPROX
      yieldIrrigated: 200,
      costRainfed: 12000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 18000,
      priceNow: 300, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 300 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "mentha",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 90, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 110, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_mentha",
      sowMonths: [2, 3], // Feb-Mar. APPROX (mint oil, quintal of OIL, not leaf)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.75,
      soil: { black: 50, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 0.6,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 25000,
      priceNow: 100000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 70000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 100,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "ashwagandha",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 15, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 70, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 71, to: 100, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 130, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 131, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_ashwagandha",
      sowMonths: [7, 8], // Jul-Aug, with the monsoon. APPROX (dry root)
      rainfedMonths: [7, 8],
      durationMonths: 5, // APPROX
      peakMmDay: 2.5, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 7.5, idealHi: 8.0, okLo: 6.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 2, // quintal per acre, APPROX
      yieldIrrigated: 3,
      costRainfed: 10000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 14000,
      priceNow: 30000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 15000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 30,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "chia",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 90, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 120, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 121, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_chia",
      sowMonths: [10, 11], // Oct-Nov. APPROX (a new crop here, the market is small)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 3,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 12000,
      priceNow: 20000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 10000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 20,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "isabgol",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 80, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 110, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_isabgol",
      sowMonths: [11], // Nov (Rabi). APPROX (psyllium husk crop, mainly Gujarat and Rajasthan)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 2.5, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 7.0, idealHi: 8.0, okLo: 6.5, okHi: 8.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 3.5,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 12000,
      priceNow: 9000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 6000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 9,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "sugarbeet",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 31, to: 100, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 101, to: 150, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 151, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_sugarbeet",
      sowMonths: [10, 11], // Oct-Nov. APPROX (a new crop here, check the buyer first)
      rainfedMonths: [],
      durationMonths: 6, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 200,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 25000,
      priceNow: 450, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 300, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 450 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "toria",
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 65, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 66, to: 85, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 86, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_toria",
      sowMonths: [9, 10], // Sep-Oct. APPROX (rapeseed)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 2.5, // quintal per acre, APPROX
      yieldIrrigated: 4,
      costRainfed: 7000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 10000,
      priceNow: 6000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "kalonji",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 65, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 66, to: 100, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 130, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 131, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_kalonji",
      sowMonths: [10, 11], // Oct-Nov. APPROX (black cumin seed)
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 2.5, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 3,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 12000,
      priceNow: 25000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 15000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 25,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "tulsi",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 90, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 110, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_tulsi",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (dry herb or seed, a small market)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 15,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 20000,
      priceNow: 6000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 3500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "knolkhol",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 16, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 65, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 66, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_knolkhol",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX (navalkol)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 70,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 40000,
      priceNow: 1200, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 600, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,200 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "broccoli",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 90, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_broccoli",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 70000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "lettuce",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 16, to: 30, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 31, to: 50, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 51, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_lettuce",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 50,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 50000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "spongegourd",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 110, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_spongegourd",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (gilki)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 50,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 1800, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 900, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,800 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "ivygourd",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 180, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 181, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_ivygourd",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (tondli, a climber that lasts years)
      rainfedMonths: [],
      durationMonths: 6, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "pointedgourd",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 180, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 181, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_pointedgourd",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (parwal)
      rainfedMonths: [],
      durationMonths: 6, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 50,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 70000,
      priceNow: 4000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "yardlongbean",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 90, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_yardlongbean",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (chavli pods)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 45000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "dolichospods",
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 110, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_dolichospods",
      sowMonths: [6, 7, 10, 11], // Jun-Jul or Oct-Nov. APPROX (pavta, green pods)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 25,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 35000,
      priceNow: 3500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "broadbean",
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 110, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_broadbean",
      sowMonths: [10, 11], // Oct-Nov. APPROX (papdi pods)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 35000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "dill",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 25, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 26, to: 40, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 41, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_dill",
      sowMonths: [10, 11, 2], // Oct-Nov or Feb. APPROX (shepu, leaves)
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 20000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "springonion",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 16, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 70, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_springonion",
      sowMonths: [10, 11, 12], // Oct-Dec. APPROX
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 50000,
      priceNow: 2000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "mint",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 80, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_mint",
      sowMonths: [2, 3, 6, 7], // Feb-Mar or Jun-Jul. APPROX (pudina, leaves)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 80,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 40000,
      priceNow: 2000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "yam",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 60, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 61, to: 150, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 151, to: 210, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 211, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_yam",
      sowMonths: [4, 5], // Apr-May, before the monsoon. APPROX (suran)
      rainfedMonths: [],
      durationMonths: 8, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 60, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 100,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 120000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "kantola",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 100, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_kantola",
      sowMonths: [6, 7], // Jun-Jul. APPROX (spiny gourd, kartoli)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 40000,
      priceNow: 5000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "turnip",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 16, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 70, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_turnip",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 30000,
      priceNow: 1000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "amaranthleaf",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 25, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 26, to: 40, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 41, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_amaranthleaf",
      sowMonths: [3, 4, 5, 6, 7, 8], // Mar-Aug. APPROX (chavlai, tandulja, leaves)
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 25000,
      priceNow: 1200, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 600, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,200 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "sorrel",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 16, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 60, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 61, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_sorrel",
      sowMonths: [6, 7, 8], // Jun-Aug. APPROX (ambadi bhaji, leaves)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 25000,
      priceNow: 1200, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 600, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,200 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "mustardgreens",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 25, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 26, to: 40, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 41, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_mustardgreens",
      sowMonths: [10, 11], // Oct-Nov. APPROX (sarson leaves)
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 25000,
      priceNow: 1000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "babycorn",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 60, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 61, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_babycorn",
      sowMonths: [6, 7, 10, 11, 2], // Jun-Jul, Oct-Nov or Feb. APPROX (peeled baby corn)
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 80, red: 90, light: 75 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 15,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 35000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "zucchini",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 16, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 80, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_zucchini",
      sowMonths: [10, 11, 2], // Oct-Nov or Feb. APPROX
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 80,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "cherrytomato",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 150, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 151, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_cherrytomato",
      sowMonths: [7, 8, 10, 11], // Jul-Aug or Oct-Nov, transplanted. APPROX
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 70,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 130000,
      priceNow: 4000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "redcabbage",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 110, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_redcabbage",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 80,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 70000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "chinacabbage",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 80, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_chinacabbage",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 100,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "kale",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 100, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_kale",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 50000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "celery",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 31, to: 70, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 71, to: 120, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 121, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_celery",
      sowMonths: [9, 10], // Sep-Oct. APPROX
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 80,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 80000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "parsley",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 90, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_parsley",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 40000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "leek",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 31, to: 80, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 81, to: 130, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 131, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_leek",
      sowMonths: [9, 10], // Sep-Oct. APPROX
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 70,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "bathua",
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 25, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 26, to: 40, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 41, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_bathua",
      sowMonths: [10, 11], // Oct-Nov. APPROX (leaves)
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 20000,
      priceNow: 1000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "purslane",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 25, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 26, to: 40, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 41, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_purslane",
      sowMonths: [3, 4, 5, 6, 7], // Mar-Jul. APPROX (ghol, leaves)
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 25,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 20000,
      priceNow: 1000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "cassava",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 60, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 61, to: 150, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 151, to: 260, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 261, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_cassava",
      sowMonths: [4, 5, 6], // Apr-Jun. APPROX (tapioca)
      rainfedMonths: [],
      durationMonths: 9, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 50, red: 95, light: 100 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 100,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 50000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "coconut",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Coast.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_coconut",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.5, okLo: 5.0, okHi: 8.0 }, // APPROX
      yearsToIncome: 6, // APPROX
      yieldBearing: 35, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 60000, // APPROX
      priceNow: 4000, // APPROX: rough price, not looked up
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Grows best on the coast and needs a lot of water.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "drumstick",
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Quick to bear.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_drumstick",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 3, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 1, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 25000, // Rs per acre per year, APPROX
      establishment: 30000, // APPROX
      priceNow: 4000, // APPROX: rough price, not looked up
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Pods, quick to bear.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "curryleaf",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Leaves.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_curryleaf",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 3, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 2, // APPROX
      yieldBearing: 50, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 30000, // APPROX
      priceNow: 4000, // APPROX: rough price, not looked up
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Leaves.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "litchi",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Humid climate.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_litchi",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 90, light: 70 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yearsToIncome: 6, // APPROX
      yieldBearing: 25, // quintal per acre once fully bearing, APPROX
      annualCost: 50000, // Rs per acre per year, APPROX
      establishment: 70000, // APPROX
      priceNow: 8000, // APPROX: rough price, not looked up
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Needs a humid climate, risky on dry plains.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "kinnow",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 7, // APPROX
      // Fruit trees go by the calendar month. APPROX. Cool winters.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_kinnow",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 50, // quintal per acre once fully bearing, APPROX
      annualCost: 50000, // Rs per acre per year, APPROX
      establishment: 60000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Does best with cool winters.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "grapefruit",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 7, // APPROX
      // Fruit trees go by the calendar month. APPROX. Citrus.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_grapefruit",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 60, // quintal per acre once fully bearing, APPROX
      annualCost: 50000, // Rs per acre per year, APPROX
      establishment: 60000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "carambola",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Star fruit.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_carambola",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 3000, // APPROX: rough price, not looked up
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "kavath",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 14, // APPROX
      // Fruit trees go by the calendar month. APPROX. Wood apple. Hardy.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_kavath",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 75, red: 95, light: 100 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 8, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 15000, // Rs per acre per year, APPROX
      establishment: 25000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Hardy, dry land.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "mulberry",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Fruit type.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_mulberry",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 3, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 85, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.0 }, // APPROX
      yearsToIncome: 1, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 4000, // APPROX: rough price, not looked up
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Fruit type, not the silk-worm leaf crop.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "datepalm",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Hot dry climate.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_datepalm",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 70, light: 100 }, // APPROX
      ph: { idealLo: 7.0, idealHi: 8.5, okLo: 6.5, okHi: 9.0 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 40000, // Rs per acre per year, APPROX
      establishment: 100000, // APPROX
      priceNow: 8000, // APPROX: rough price, not looked up
      priceLow: 5000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Needs a very hot, dry climate.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "soursop",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Warm humid.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_soursop",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 25, // quintal per acre once fully bearing, APPROX
      annualCost: 25000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 4000, // APPROX: rough price, not looked up
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Warm, humid climate.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "charoli",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 14, // APPROX
      // Fruit trees go by the calendar month. APPROX. Seed.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_charoli",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 80, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 7, // APPROX
      yieldBearing: 2, // quintal per acre once fully bearing, APPROX
      annualCost: 10000, // Rs per acre per year, APPROX
      establishment: 20000, // APPROX
      priceNow: 60000, // APPROX: rough price, not looked up
      priceLow: 30000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 60,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Seed (chironji), tiny yield but very high price per quintal.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "mahua",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 14, // APPROX
      // Fruit trees go by the calendar month. APPROX. Very slow.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_mahua",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 75, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 10, // APPROX
      yieldBearing: 15, // quintal per acre once fully bearing, APPROX
      annualCost: 10000, // Rs per acre per year, APPROX
      establishment: 20000, // APPROX
      priceNow: 4000, // APPROX: rough price, not looked up
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Flowers and seeds, a very slow tree.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "ramphal",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Bullock's heart.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_ramphal",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 8.0, okLo: 5.5, okHi: 8.5 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 25, // quintal per acre once fully bearing, APPROX
      annualCost: 20000, // Rs per acre per year, APPROX
      establishment: 30000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "lasoda",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Gonda.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_lasoda",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 80, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 15000, // Rs per acre per year, APPROX
      establishment: 30000, // APPROX
      priceNow: 3000, // APPROX: rough price, not looked up
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Gonda, used for pickles.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "noni",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Noni.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_noni",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 3, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 8.0, okLo: 5.5, okHi: 8.5 }, // APPROX
      yearsToIncome: 2, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 25000, // Rs per acre per year, APPROX
      establishment: 35000, // APPROX
      priceNow: 3000, // APPROX: rough price, not looked up
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. A small market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "passionfruit",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Climber.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_passionfruit",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 3, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yearsToIncome: 1, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 80000, // Rs per acre per year, APPROX
      establishment: 120000, // APPROX
      priceNow: 6000, // APPROX: rough price, not looked up
      priceLow: 3000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Climber, needs a frame and cooler weather.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "acerola",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Barbados cherry.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_acerola",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 3, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 2, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 25000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 5000, // APPROX: rough price, not looked up
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "roseapple",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Jamb.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_roseapple",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 20000, // Rs per acre per year, APPROX
      establishment: 35000, // APPROX
      priceNow: 3000, // APPROX: rough price, not looked up
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "bilimbi",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Sour.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_bilimbi",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 3, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 20000, // Rs per acre per year, APPROX
      establishment: 30000, // APPROX
      priceNow: 3000, // APPROX: rough price, not looked up
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Sour fruit, used in cooking.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "hogplum",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Ambada.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_hogplum",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 25, // quintal per acre once fully bearing, APPROX
      annualCost: 15000, // Rs per acre per year, APPROX
      establishment: 25000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Ambada, mainly Konkan.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "stargooseberry",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Rai awla.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_stargooseberry",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 3, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 20000, // Rs per acre per year, APPROX
      establishment: 30000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Rai awla.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "palmyra",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 20, // APPROX
      // Fruit trees go by the calendar month. APPROX. Tad.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_palmyra",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 50, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.5, okLo: 6.0, okHi: 9.0 }, // APPROX
      yearsToIncome: 10, // APPROX
      yieldBearing: 20, // quintal per acre once fully bearing, APPROX
      annualCost: 8000, // Rs per acre per year, APPROX
      establishment: 20000, // APPROX
      priceNow: 2000, // APPROX: rough price, not looked up
      priceLow: 1000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Tad palm, very hardy, very slow.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "peach",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 7, // APPROX
      // Fruit trees go by the calendar month. APPROX. Low-chill varieties.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_peach",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 50000, // Rs per acre per year, APPROX
      establishment: 80000, // APPROX
      priceNow: 5000, // APPROX: rough price, not looked up
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Only low-chill varieties suit the plains.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "plum",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 7, // APPROX
      // Fruit trees go by the calendar month. APPROX. Low-chill varieties.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_plum",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 50000, // Rs per acre per year, APPROX
      establishment: 80000, // APPROX
      priceNow: 5000, // APPROX: rough price, not looked up
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Only low-chill varieties suit the plains.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "pear",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 7, // APPROX
      // Fruit trees go by the calendar month. APPROX. Low-chill varieties.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_pear",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 50, // quintal per acre once fully bearing, APPROX
      annualCost: 50000, // Rs per acre per year, APPROX
      establishment: 80000, // APPROX
      priceNow: 4000, // APPROX: rough price, not looked up
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Only low-chill varieties suit the plains.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "longan",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Warm humid.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_longan",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 25, // quintal per acre once fully bearing, APPROX
      annualCost: 40000, // Rs per acre per year, APPROX
      establishment: 70000, // APPROX
      priceNow: 8000, // APPROX: rough price, not looked up
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Warm, humid climate.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "mangosteen",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Konkan only.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_mangosteen",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 90, light: 70 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.0 }, // APPROX
      yearsToIncome: 8, // APPROX
      yieldBearing: 20, // quintal per acre once fully bearing, APPROX
      annualCost: 50000, // Rs per acre per year, APPROX
      establishment: 100000, // APPROX
      priceNow: 10000, // APPROX: rough price, not looked up
      priceLow: 5000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 10,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Only the humid Konkan coast.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "olive",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 14, // APPROX
      // Fruit trees go by the calendar month. APPROX. Dry climate.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_olive",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 7.0, idealHi: 8.0, okLo: 6.5, okHi: 8.5 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 20, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 80000, // APPROX
      priceNow: 8000, // APPROX: rough price, not looked up
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Dry climate, mainly Rajasthan.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "apple",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 7, // APPROX
      // Fruit trees go by the calendar month. APPROX. HRMN-99 type.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_apple",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 60000, // Rs per acre per year, APPROX
      establishment: 100000, // APPROX
      priceNow: 8000, // APPROX: rough price, not looked up
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Only special low-chill types like HRMN-99 suit the plains.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "kabuligram",
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 55, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 56, to: 85, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 86, to: 110, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_kabuligram",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (kabuli chana, big white gram)
      rainfedMonths: [10],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 3, // quintal per acre, APPROX
      yieldIrrigated: 6,
      costRainfed: 11000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 15000,
      priceNow: 8000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 6000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "rabimaize",
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 55, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 56, to: 75, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 76, to: 110, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_rabimaize",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (market price, not the MSP)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 25,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 20000,
      priceNow: 2300, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1900, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,300 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "summermoong",
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 55, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 70, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_summermoong",
      sowMonths: [2, 3], // Feb-Mar (summer). APPROX (needs irrigation)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 3,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 8000,
      priceNow: 8000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 6500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "summergroundnut",
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 70, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 110, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_summergroundnut",
      sowMonths: [1, 2], // Jan-Feb (summer). APPROX (needs irrigation)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.75,
      soil: { black: 70, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 10,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 28000,
      priceNow: 6500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 5000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "summerbajra",
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 55, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 80, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_summerbajra",
      sowMonths: [2, 3], // Feb-Mar (summer). APPROX (needs irrigation)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.75,
      soil: { black: 70, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 9.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 10,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 10000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "safedmusli",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 31, to: 90, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 91, to: 140, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 141, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_safedmusli",
      sowMonths: [6, 7], // Jun-Jul. APPROX (dry roots, the seed material is costly, a small market)
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 50, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 4,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 150000,
      priceNow: 60000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 30000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 60,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "jute",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 90, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 120, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 121, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_jute",
      sowMonths: [4, 5], // Apr-May. APPROX (fibre, a humid-climate crop, mainly the east)
      rainfedMonths: [4, 5],
      durationMonths: 5, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 85 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 8,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 18000,
      priceNow: 5000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "taramira",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 70, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 100, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_taramira",
      sowMonths: [10], // Oct. APPROX (rocket seed, dry land, mainly the north)
      rainfedMonths: [10],
      durationMonths: 4, // APPROX
      peakMmDay: 2.5, // APPROX
      efficiency: 0.75,
      soil: { black: 70, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 7.0, idealHi: 8.5, okLo: 6.5, okHi: 9.0 }, // APPROX
      yieldRainfed: 1.5, // quintal per acre, APPROX
      yieldIrrigated: 3,
      costRainfed: 5000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 7000,
      priceNow: 5000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "browntop",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 14, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 60, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 61, to: 80, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_browntop",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (korale millet)
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.75,
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: 3, // quintal per acre, APPROX
      yieldIrrigated: 4,
      costRainfed: 7000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 9000,
      priceNow: 4500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 3000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "canola",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 12, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 55, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 56, to: 80, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 110, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_canola",
      sowMonths: [10, 11], // Oct-Nov (Rabi). APPROX (canola rapeseed)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 5,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 13000,
      priceNow: 6000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "tinda",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 80, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_tinda",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (apple gourd)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 40000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "gherkin",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 80, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_gherkin",
      sowMonths: [6, 7, 10, 11], // Jun-Jul or Oct-Nov. APPROX (pickling cucumber, needs a pickle buyer)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "swisschard",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 16, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 60, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 61, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_swisschard",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX (leaves)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 30000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "pakchoi",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 25, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 26, to: 45, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 46, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_pakchoi",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX (leaves)
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 50,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 35000,
      priceNow: 2000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "brusselssprouts",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 31, to: 70, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 71, to: 130, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 131, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_brusselssprouts",
      sowMonths: [9, 10], // Sep-Oct. APPROX (needs a cool season)
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 80000,
      priceNow: 4000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "rocket",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 25, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 26, to: 40, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 41, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_rocket",
      sowMonths: [10, 11], // Oct-Nov. APPROX (arugula, leaves)
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 30000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "gardencress",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 20, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 21, to: 35, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 36, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_gardencress",
      sowMonths: [10, 11], // Oct-Nov. APPROX (halim, leaves)
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 15,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 15000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "waterspinach",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 4, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 10, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 11, to: 25, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 26, to: 50, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 51, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_waterspinach",
      sowMonths: [4, 5, 6, 7], // Apr-Jul. APPROX (leafy, likes wet soil)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 50,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 30000,
      priceNow: 1000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "malabarspinach",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 100, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_malabarspinach",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (mayalu, a climber)
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 35000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "chives",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 90, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_chives",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX (leaves)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 20,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 30000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "breadfruit",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Humid coast.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_breadfruit",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 20000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 2000, // APPROX: rough price, not looked up
      priceLow: 1000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Humid coast.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "rambutan",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Humid.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_rambutan",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 90, light: 70 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.0 }, // APPROX
      yearsToIncome: 6, // APPROX
      yieldBearing: 20, // quintal per acre once fully bearing, APPROX
      annualCost: 50000, // Rs per acre per year, APPROX
      establishment: 80000, // APPROX
      priceNow: 6000, // APPROX: rough price, not looked up
      priceLow: 3000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Only the humid Konkan climate.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "persimmon",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Cool winters.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_persimmon",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 40000, // Rs per acre per year, APPROX
      establishment: 70000, // APPROX
      priceNow: 5000, // APPROX: rough price, not looked up
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Needs cool winters.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "loquat",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Cool winters.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_loquat",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 3, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 50000, // APPROX
      priceNow: 4000, // APPROX: rough price, not looked up
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Needs cool winters.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "walnut",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Hills.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_walnut",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 8, // APPROX
      yieldBearing: 8, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 100000, // APPROX
      priceNow: 30000, // APPROX: rough price, not looked up
      priceLow: 15000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 30,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Hills only, very slow.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "almond",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 10, // APPROX
      // Fruit trees go by the calendar month. APPROX. Cold climate.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_almond",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 5, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 100000, // APPROX
      priceNow: 60000, // APPROX: rough price, not looked up
      priceLow: 35000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 60,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Needs a cold climate, mainly Kashmir and Himachal.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "cocoa",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Shade crop.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_cocoa",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 50, red: 95, light: 80 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 5, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 50000, // APPROX
      priceNow: 25000, // APPROX: rough price, not looked up
      priceLow: 15000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 25,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Dry beans. Grown under coconut or arecanut shade in the humid south and Konkan.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "tendu",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 14, // APPROX
      // Fruit trees go by the calendar month. APPROX. Local fruit.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_tendu",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 75, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 7, // APPROX
      yieldBearing: 20, // quintal per acre once fully bearing, APPROX
      annualCost: 8000, // Rs per acre per year, APPROX
      establishment: 20000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Tembhurni, a hardy local fruit with a small market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "kiwi",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Cool hills.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_kiwi",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 90, light: 70 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.0 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 50, // quintal per acre once fully bearing, APPROX
      annualCost: 100000, // Rs per acre per year, APPROX
      establishment: 200000, // APPROX
      priceNow: 8000, // APPROX: rough price, not looked up
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Cool hills only.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "cherry",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Cold hills.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_cherry",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 5, // APPROX
      yieldBearing: 20, // quintal per acre once fully bearing, APPROX
      annualCost: 60000, // Rs per acre per year, APPROX
      establishment: 120000, // APPROX
      priceNow: 15000, // APPROX: rough price, not looked up
      priceLow: 8000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 15,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Cold hills only.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "marigold",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 45, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 46, to: 70, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 120, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 121, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_marigold",
      sowMonths: [6, 7, 9, 10, 2, 3], // Jun-Jul, Sep-Oct or Feb-Mar. APPROX (flowers, price jumps at festivals)
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 7.5, okLo: 6.0, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 35000,
      priceNow: 3500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "chrysanthemum",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 90, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 150, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 151, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_chrysanthemum",
      sowMonths: [6, 7, 8], // Jun-Aug. APPROX (shevanti flowers)
      rainfedMonths: [],
      durationMonths: 6, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 25,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 6000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 3000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "aster",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 70, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 110, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_aster",
      sowMonths: [6, 7], // Jun-Jul. APPROX (China aster flowers)
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 25,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 40000,
      priceNow: 4000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 2000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 4,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "gaillardia",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 70, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 120, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 121, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_gaillardia",
      sowMonths: [6, 7, 9, 10], // Jun-Jul or Sep-Oct. APPROX (flowers)
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 35000,
      priceNow: 3500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "drychilli",
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 60, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 61, to: 90, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 91, to: 150, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 151, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_drychilli",
      sowMonths: [6, 7], // Jun-Jul, with the monsoon. APPROX (dry red chilli, not green)
      rainfedMonths: [6, 7],
      durationMonths: 8, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: 4, // quintal per acre, APPROX
      yieldIrrigated: 8,
      costRainfed: 40000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 15000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 9000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 15,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "summersunflower",
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 70, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 100, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_summersunflower",
      sowMonths: [1, 2], // Jan-Feb (summer). APPROX (needs irrigation)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 7,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 18000,
      priceNow: 7500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 6000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 7,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "summersesame",
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 55, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 85, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 86, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_summersesame",
      sowMonths: [2, 3], // Feb-Mar (summer). APPROX (needs irrigation)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 3.5,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 9000,
      priceNow: 9500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 7500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 9,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "summerurad",
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 35, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 55, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 70, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_summerurad",
      sowMonths: [2, 3], // Feb-Mar (summer). APPROX (needs irrigation)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 3,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 8000,
      priceNow: 7500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 6000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 7,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "sudangrass",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 45, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"]] },
        { from: 26, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 55, nameKey: "st_grain", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 56, to: 70, nameKey: "st_grainfill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 71, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_sudangrass",
      sowMonths: [3, 4, 6, 7], // Mar-Apr or Jun-Jul. APPROX (green fodder for cattle)
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.75,
      soil: { black: 85, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yieldRainfed: 60, // quintal per acre, APPROX
      yieldIrrigated: 200,
      costRainfed: 8000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 14000,
      priceNow: 250, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 180, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 250 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Fodder is mostly sold to dairy farmers nearby.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "cowpeafodder",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 40, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_weed_early"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 50, nameKey: "st_flower", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 51, to: 65, nameKey: "st_fill", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 66, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "crop",
      nameKey: "crop_cowpeafodder",
      sowMonths: [6, 7, 2, 3], // Jun-Jul or Feb-Mar. APPROX (green fodder)
      rainfedMonths: [6, 7],
      durationMonths: 3, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.75,
      soil: { black: 80, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: 50, // quintal per acre, APPROX
      yieldIrrigated: 120,
      costRainfed: 7000, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 11000,
      priceNow: 250, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 180, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 250 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Fodder is mostly sold to dairy farmers nearby.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "coloredcapsicum",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 30, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 31, to: 70, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 71, to: 170, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 171, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_coloredcapsicum",
      sowMonths: [7, 8, 10], // Jul-Aug or Oct. APPROX (red and yellow, usually grown under a polyhouse)
      rainfedMonths: [],
      durationMonths: 6, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 200000,
      priceNow: 6000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 3000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 6,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "kakdi",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 16, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 80, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 81, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_kakdi",
      sowMonths: [2, 3, 6, 7], // Feb-Mar or Jun-Jul. APPROX (long melon)
      rainfedMonths: [],
      durationMonths: 3, // APPROX
      peakMmDay: 4.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 40000,
      priceNow: 1500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "daikon",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 15, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 16, to: 35, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 36, to: 60, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 61, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_daikon",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX (white radish)
      rainfedMonths: [],
      durationMonths: 2, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 80,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 30000,
      priceNow: 1000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 1,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "wingedbean",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 40, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 41, to: 80, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 81, to: 150, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 151, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_wingedbean",
      sowMonths: [6, 7], // Jun-Jul. APPROX
      rainfedMonths: [],
      durationMonths: 5, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 30,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 45000,
      priceNow: 3500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "snowpeas",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 100, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_snowpeas",
      sowMonths: [10, 11], // Oct-Nov. APPROX (needs a cool season)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 25,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 50000,
      priceNow: 8000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 4000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 8,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "savoycabbage",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 100, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_savoycabbage",
      sowMonths: [9, 10, 11], // Sep-Nov. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 70,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 70000,
      priceNow: 2000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "redokra",
      waterIntervalDays: 5, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 21, to: 40, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 41, to: 120, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 121, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_redokra",
      sowMonths: [2, 3, 6, 7], // Feb-Mar or Jun-Jul. APPROX
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 5.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 40,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 50000,
      priceNow: 2500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "limabean",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 7, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 25, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"], ["dont", "t_no_standing_water"]] },
        { from: 26, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 110, nameKey: "st_fruiting", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 111, to: 9999, nameKey: "st_mature", water: "normal", tips: [["do", "t_harvest_generic"], ["do", "t_scout"]] }
      ],
      type: "vegetable",
      nameKey: "crop_limabean",
      sowMonths: [6, 7, 10, 11], // Jun-Jul or Oct-Nov. APPROX (green pods)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 25,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 35000,
      priceNow: 3500, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "coloredcauliflower",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 20, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 21, to: 50, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 51, to: 100, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 101, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_coloredcauliflower",
      sowMonths: [8, 9, 10], // Aug-Oct. APPROX (orange, purple or green heads)
      rainfedMonths: [],
      durationMonths: 4, // APPROX
      peakMmDay: 4.0, // APPROX
      efficiency: 0.9,
      soil: { black: 75, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.0, okLo: 5.5, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 70000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "arrowroot",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      irrigDepthMm: 30, // APPROX
      // Stages by days since sowing or planting, APPROX. Verify with MPKV / KVK.
      stages: [
        { from: 0, to: 60, nameKey: "st_establish", water: "normal", tips: [["do", "t_even_water"]] },
        { from: 61, to: 140, nameKey: "st_veg", water: "normal", tips: [["do", "t_weed_early"], ["do", "t_scout"]] },
        { from: 141, to: 220, nameKey: "st_grand", water: "critical", tips: [["do", "t_critical_water"], ["do", "t_scout"]] },
        { from: 221, to: 9999, nameKey: "st_mature", water: "stop", tips: [["do", "t_harvest_generic"]] }
      ],
      type: "vegetable",
      nameKey: "crop_arrowroot",
      sowMonths: [5, 6], // May-Jun. APPROX (kuva, tuber, mainly Konkan)
      rainfedMonths: [],
      durationMonths: 8, // APPROX
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9,
      soil: { black: 60, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yieldRainfed: null, // quintal per acre, APPROX
      yieldIrrigated: 60,
      costRainfed: null, // Rs per acre. APPROX: not checked against a published cost.
      costIrrigated: 60000,
      priceNow: 3000, // APPROX: rough price, not looked up. Check your mandi.
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "umbar",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 14, // APPROX
      // Fruit trees go by the calendar month. APPROX. Cluster fig.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_umbar",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 75, red: 95, light: 95 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 6, // APPROX
      yieldBearing: 20, // quintal per acre once fully bearing, APPROX
      annualCost: 8000, // Rs per acre per year, APPROX
      establishment: 15000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Cluster fig, a hardy local tree.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "shindi",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 20, // APPROX
      // Fruit trees go by the calendar month. APPROX. Wild date.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_shindi",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 2.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 90, light: 100 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.5, okLo: 6.0, okHi: 9.0 }, // APPROX
      yearsToIncome: 6, // APPROX
      yieldBearing: 15, // quintal per acre once fully bearing, APPROX
      annualCost: 6000, // Rs per acre per year, APPROX
      establishment: 10000, // APPROX
      priceNow: 2500, // APPROX: rough price, not looked up
      priceLow: 1200, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 2,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Wild date palm, a local tree.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "tamarillo",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Cool hills.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_tamarillo",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 3, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yearsToIncome: 2, // APPROX
      yieldBearing: 40, // quintal per acre once fully bearing, APPROX
      annualCost: 60000, // Rs per acre per year, APPROX
      establishment: 80000, // APPROX
      priceNow: 5000, // APPROX: rough price, not looked up
      priceLow: 2500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 5,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Tree tomato, a cool hill crop.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "nutmeg",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Spice.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_nutmeg",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 90, light: 70 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.0 }, // APPROX
      yearsToIncome: 8, // APPROX
      yieldBearing: 3, // quintal per acre once fully bearing, APPROX
      annualCost: 40000, // Rs per acre per year, APPROX
      establishment: 100000, // APPROX
      priceNow: 60000, // APPROX: rough price, not looked up
      priceLow: 35000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 60,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Spice, humid Konkan or south, very slow.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "blackpepper",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Spice vine.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_blackpepper",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.0 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 4, // quintal per acre once fully bearing, APPROX
      annualCost: 40000, // Rs per acre per year, APPROX
      establishment: 80000, // APPROX
      priceNow: 60000, // APPROX: rough price, not looked up
      priceLow: 40000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 60,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Spice vine on a support tree, humid Konkan or south.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "cinnamon",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Spice.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_cinnamon",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 6, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 90, light: 80 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.0 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 5, // quintal per acre once fully bearing, APPROX
      annualCost: 30000, // Rs per acre per year, APPROX
      establishment: 50000, // APPROX
      priceNow: 30000, // APPROX: rough price, not looked up
      priceLow: 18000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 30,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Bark spice, humid Konkan or south.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "coffee",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 6, // APPROX
      // Fruit trees go by the calendar month. APPROX. Hill shade crop.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_coffee",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 8, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 40, red: 90, light: 70 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 6.5, okLo: 5.0, okHi: 7.0 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 6, // quintal per acre once fully bearing, APPROX
      annualCost: 40000, // Rs per acre per year, APPROX
      establishment: 100000, // APPROX
      priceNow: 40000, // APPROX: rough price, not looked up
      priceLow: 25000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 40,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Needs shade and the Ghat hills, not the plains.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "citron",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Citrus.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_citron",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 90, light: 90 }, // APPROX
      ph: { idealLo: 6.0, idealHi: 7.5, okLo: 5.5, okHi: 8.0 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 25000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 3000, // APPROX: rough price, not looked up
      priceLow: 1500, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Mahalunga, a citrus used in pickles.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "apricot",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Cool climate.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_apricot",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 4, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.0, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 60, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 6.5, idealHi: 8.0, okLo: 6.0, okHi: 8.5 }, // APPROX
      yearsToIncome: 4, // APPROX
      yieldBearing: 20, // quintal per acre once fully bearing, APPROX
      annualCost: 40000, // Rs per acre per year, APPROX
      establishment: 80000, // APPROX
      priceNow: 10000, // APPROX: rough price, not looked up
      priceLow: 5000, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 10,000 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Cool climate, mainly hills.",
      priceRough: true, // price not confirmed: ranking uses the low price
      priceVolatile: true
    },
    {
      id: "starapple",
      niche: true, // small market, special climate or local buyer: ranked lower on purpose
      waterIntervalDays: 8, // APPROX
      // Fruit trees go by the calendar month. APPROX. Warm humid.
      seasons: [
        { months: [3, 4, 5], nameKey: "st_hot", water: "critical", tips: [["do", "t_mulch"], ["do", "t_even_water"]] },
        { months: [6, 7, 8, 9], nameKey: "st_monsoon", water: "normal", tips: [["do", "t_drain_monsoon"], ["do", "t_clean_orchard"]] },
        { months: [10, 11, 12, 1, 2], nameKey: "st_cool", water: "normal", tips: [["do", "t_even_water"], ["do", "t_clean_orchard"]] }
      ],
      type: "fruit",
      nameKey: "crop_starapple",
      sowMonths: [7, 8, 2, 3], // plant in monsoon or late winter. APPROX
      rainfedMonths: [],
      perennial: true,
      waterUntilIdx: 5, // APPROX. See dryIdx in engine.js
      peakMmDay: 3.5, // APPROX
      efficiency: 0.9, // drip
      soil: { black: 70, red: 95, light: 90 }, // APPROX
      ph: { idealLo: 5.5, idealHi: 7.0, okLo: 5.0, okHi: 7.5 }, // APPROX
      yearsToIncome: 6, // APPROX
      yieldBearing: 30, // quintal per acre once fully bearing, APPROX
      annualCost: 25000, // Rs per acre per year, APPROX
      establishment: 40000, // APPROX
      priceNow: 3500, // APPROX: rough price, not looked up
      priceLow: 1800, // APPROX
      msp: false,
      priceNote: "Rough price, about Rs 3,500 per quintal. Not checked against a mandi, prices swing a lot. Check your market. Warm and humid.",
      priceRough: true, // price not confirmed: ranking uses the low price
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
