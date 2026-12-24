/* Krishi Sathi - photo check rules.
   The app cannot read a photo by itself (no trained model for these crops, and no server).
   So the farmer takes a photo to show the agriculture officer, and tells the app what they see.
   The app then gives safe, general advice. It never names a chemical and never gives a dose.
   SAFETY: only general causes are said ("can come from..."). A sure diagnosis always goes to the Krishi Kendra. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});

  // the questions, in order: what -> detail (depends on "what") -> spread
  var WHAT = { id: "what", table: "photo_what", q: "ph_q_what", opts: [["leaf", "ph_w_leaf"], ["bug", "ph_w_bug"], ["weed", "ph_w_weed"], ["fruit", "ph_w_fruit"]] };

  var DETAIL = {
    leaf: {
      id: "detail",
      table: "photo_leaf",
      q: "ph_q_leaf",
      opts: [["spots", "ph_l_spots"], ["yellow", "ph_l_yellow"], ["curl", "ph_l_curl"], ["powder", "ph_l_powder"], ["holes", "ph_l_holes"], ["dry", "ph_l_dry"]]
    },
    bug: {
      id: "detail",
      table: "photo_bug",
      q: "ph_q_bug",
      opts: [["seen", "ph_b_seen"], ["eaten", "ph_b_eaten"], ["sticky", "ph_b_sticky"]]
    },
    weed: {
      id: "detail",
      table: "photo_weed",
      q: "ph_q_weed",
      opts: [["broad", "ph_wd_broad"], ["grass", "ph_wd_grass"], ["climb", "ph_wd_climb"], ["unknown", "ph_wd_unknown"]]
    },
    fruit: {
      id: "detail",
      table: "photo_fruit",
      q: "ph_q_fruit",
      opts: [["crack", "ph_f_crack"], ["spots", "ph_f_spots"], ["rot", "ph_f_rot"], ["drop", "ph_f_drop"]]
    }
  };

  var SPREAD = { id: "spread", table: "photo_spread", q: "ph_q_spread", opts: [["few", "ph_s_few"], ["half", "ph_s_half"], ["most", "ph_s_most"]] };
  var SPREAD_WEED = { id: "spread", table: "photo_spread", q: "ph_q_spread_weed", opts: [["few", "ph_sw_few"], ["half", "ph_sw_half"], ["most", "ph_sw_most"]] };

  var STEP_COUNT = 3;

  // step 0, 1 or 2 -> the question to show
  function stepFor(step, answers) {
    if (step === 0) return WHAT;
    if (step === 1) return DETAIL[answers.what] || null;
    if (step === 2) return answers.what === "weed" ? SPREAD_WEED : SPREAD;
    return null;
  }

  // the advice for each thing the farmer can pick: [kind, text key]
  var ADVICE = {
    leaf: {
      spots: [["do", "pd_leaf_spots"], ["do", "pd_dry_leaves"]],
      yellow: [["do", "a_leaf_yellow"], ["dont", "a_leaf_yellow_dont"]],
      curl: [["do", "pd_leaf_curl"], ["do", "pd_wash_hands"]],
      powder: [["do", "pd_leaf_powder"], ["do", "pd_dry_leaves"]],
      holes: [["do", "pd_leaf_holes"]],
      dry: [["do", "pd_leaf_dry"], ["dont", "a_leaf_yellow_dont"]]
    },
    bug: {
      seen: [["do", "pd_bug_seen"]],
      eaten: [["do", "pd_bug_eaten"]],
      sticky: [["do", "pd_bug_sticky"]]
    },
    weed: {
      broad: [["do", "pd_weed_hand"], ["do", "pd_weed_mulch"]],
      grass: [["do", "pd_weed_grass"], ["do", "pd_weed_mulch"]],
      climb: [["do", "pd_weed_climb"], ["do", "pd_weed_hand"]],
      unknown: [["do", "pd_weed_unknown"], ["do", "pd_weed_hand"]]
    },
    fruit: {
      crack: [["do", "pd_fruit_crack"]],
      spots: [["do", "pd_fruit_spots"], ["do", "pd_dry_leaves"]],
      rot: [["do", "pd_fruit_rot"]],
      drop: [["do", "pd_fruit_drop"]]
    }
  };

  var SPREAD_TEXT = { few: "pd_spread_few", half: "pd_spread_half", most: "pd_spread_most" };
  var WSPREAD_TEXT = { few: "pd_wspread_few", half: "pd_wspread_half", most: "pd_wspread_most" };
  var URGENCY = { few: "watch", half: "soon", most: "urgent" };

  function has(list, v) {
    for (var i = 0; i < list.length; i++) if (list[i][0] === v) return true;
    return false;
  }

  // answers: { what, detail, spread } -> { urgency, items: [{kind, key}] } or null if an answer is missing / not allowed
  function diagnose(answers) {
    if (!answers || !DETAIL[answers.what]) return null;
    if (!has(DETAIL[answers.what].opts, answers.detail)) return null;
    if (!has(SPREAD.opts, answers.spread)) return null;

    var what = answers.what;
    var items = [];
    var seen = {};
    function add(kind, key) {
      if (seen[kind + key]) return;
      seen[kind + key] = true;
      items.push({ kind: kind, key: key });
    }

    ADVICE[what][answers.detail].forEach(function (a) {
      add(a[0], a[1]);
    });
    add("do", what === "weed" ? WSPREAD_TEXT[answers.spread] : SPREAD_TEXT[answers.spread]);

    if (what === "weed") {
      add("dont", "pd_weed_seed_dont");
      add("dont", "pd_weedkiller_dont");
    } else {
      add("do", "pd_kvk");
      add("dont", "a_dont_spray_blind");
    }

    // a weed that is not known well still goes to the Krishi Kendra: pd_weed_unknown says so
    return { urgency: URGENCY[answers.spread], items: items };
  }

  KS.photo = {
    STEP_COUNT: STEP_COUNT,
    stepFor: stepFor,
    diagnose: diagnose,
    WHAT: WHAT,
    DETAIL: DETAIL,
    SPREAD: SPREAD,
    SPREAD_WEED: SPREAD_WEED
  };
})();
