/* Krishi Sathi - every screen of the app. Each function returns HTML text. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});
  var ui = KS.ui;
  var T = ui.T;
  var esc = ui.esc;
  var line = ui.line;

  var SOURCES = ["well", "borewell", "river", "pond", "rain"];
  var LASTS = ["all", "dec", "feb", "apr", "jun"];
  var SOILS = ["black", "red", "light", "unknown"];
  var PHS = ["acid", "neutral", "alkaline", "unknown"];

  function soilKey(k) {
    return k === "unknown" ? "dont_know" : "soil_" + k;
  }
  function phKey(k) {
    return k === "unknown" ? "dont_know" : "ph_" + k;
  }
  function phShortKey(k) {
    return k === "unknown" ? "dont_know" : "phs_" + k;
  }

  function formatDate(iso) {
    var p = iso.split("-");
    var m = parseInt(p[1], 10) - 1;
    return parseInt(p[2], 10) + " " + KS.i18n.monthName(ui.lang(), m) + " " + p[0];
  }

  function backBtn() {
    return ui.btn("← " + T("btn_back"), "back", "ghost");
  }

  /* ---------- language ---------- */
  function language() {
    var html = '<section class="screen">';
    html += '<div class="hero"><h1>कृषी साथी · कृषि साथी · Krishi Sathi</h1></div>';
    html += '<p class="center big">भाषा निवडा · भाषा चुनें · Choose language</p>';
    ["mr", "hi", "en"].forEach(function (code) {
      var L = KS.i18n.LANGS[code];
      html +=
        '<div class="optrow"><button type="button" class="opt lang" data-action="setLang" data-val="' +
        code +
        '">' +
        esc(L.name) +
        "</button>" +
        ui.speakBtn(L.name, L.code) +
        "</div>";
    });
    html += "</section>";
    return html;
  }

  /* ---------- welcome ---------- */
  function welcome() {
    var html = '<section class="screen">';
    html += '<div class="hero"><div class="leaf" aria-hidden="true">🌱</div>';
    html += line(T("appName"), "h1");
    html += line(T("tagline"), "sub");
    html += "</div>";
    html += line(T("welcome_title"), "h2");
    html += line(T("welcome_help"), "");
    html += '<div class="optrow"><button type="button" class="opt primary" data-action="goRegister">' + esc(T("welcome_new")) + "</button>" + ui.speakBtn(T("welcome_new")) + "</div>";
    html += '<div class="optrow"><button type="button" class="opt" data-action="goLogin">' + esc(T("welcome_have")) + "</button>" + ui.speakBtn(T("welcome_have")) + "</div>";
    html += '<div class="row">' + ui.btn("🌐 " + T("dash_lang"), "changeLang", "ghost") + "</div>";
    html += "</section>";
    return html;
  }

  /* ---------- register ---------- */
  function register() {
    var html = '<section class="screen">' + backBtn();
    html += line(T("reg_title"), "h2");
    html += '<form data-form="register" novalidate autocomplete="off">';
    html += ui.field("f-name", T("reg_name"), '<input id="f-name" name="name" type="text" maxlength="60" autocomplete="off">');
    html += ui.field("f-village", T("reg_village"), '<input id="f-village" name="village" type="text" maxlength="60" autocomplete="off">');
    html += ui.field("f-mobile", T("reg_mobile"), '<input id="f-mobile" name="mobile" type="text" inputmode="numeric" maxlength="10" autocomplete="off">');
    html += ui.field("f-pin", T("reg_pin"), '<input id="f-pin" name="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off">');
    html +=
      '<div class="line check"><input id="f-consent" name="consent" type="checkbox"><label for="f-consent">' +
      esc(T("reg_consent")) +
      "</label>" +
      ui.speakBtn(T("reg_consent")) +
      "</div>";
    html += ui.errBox();
    html += ui.submitBtn(T("reg_btn"));
    html += "</form></section>";
    return html;
  }

  /* ---------- login ---------- */
  function login() {
    var html = '<section class="screen">' + backBtn();
    html += line(T("login_title"), "h2");
    html += '<form data-form="login" novalidate autocomplete="off">';
    html += ui.field("f-mobile", T("reg_mobile"), '<input id="f-mobile" name="mobile" type="text" inputmode="numeric" maxlength="10" autocomplete="off">');
    html += ui.field("f-pin", T("login_pin"), '<input id="f-pin" name="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off">');
    html += ui.errBox();
    html += ui.submitBtn(T("login_btn"));
    html += "</form></section>";
    return html;
  }

  /* ---------- onboarding ---------- */
  function obSteps(a) {
    var steps = ["type", "soil", "ph", "acres", "source"];
    if (a.source && a.source !== "rain") steps.push("lasts", "pump");
    return steps;
  }

  function onboarding() {
    var ob = ui.state.ob;
    var steps = obSteps(ob.a);
    if (ob.step >= steps.length) ob.step = steps.length - 1;
    var name = steps[ob.step];
    var a = ob.a;

    var html = '<section class="screen">' + backBtn();
    html += '<div class="stepbar"><div class="stepfill" style="width:' + Math.round(((ob.step + 1) / (steps.length + 0)) * 100) + '%"></div></div>';
    html += line(T("ob_step", { n: ob.step + 1, total: steps.length }), "small");

    if (name === "type") {
      html += line(T("ob_type_q"), "h2");
      html += ui.optRow(T("ob_type_crop"), { action: "obPick", key: "type", val: "crop" }, a.type === "crop");
      html += ui.optRow(T("ob_type_fruit"), { action: "obPick", key: "type", val: "fruit" }, a.type === "fruit");
    } else if (name === "soil") {
      html += line(T("ob_soil_q"), "h2");
      SOILS.forEach(function (s) {
        html += ui.optRow(T(soilKey(s)), { action: "obPick", key: "soil", val: s }, a.soil === s);
      });
    } else if (name === "ph") {
      html += line(T("ob_ph_q"), "h2");
      html += line(T("ph_hint"), "hint");
      PHS.forEach(function (s) {
        html += ui.optRow(T(phKey(s)), { action: "obPick", key: "ph", val: s }, a.ph && a.ph.kind === s && a.ph.value === null);
      });
      html += '<form data-form="obPh" novalidate>';
      html += ui.field("f-ph", T("ph_exact"), '<input id="f-ph" name="ph" type="text" inputmode="decimal" maxlength="5" autocomplete="off" value="' + esc(a.ph && a.ph.value !== null ? a.ph.value : "") + '">');
      html += ui.errBox();
      html += ui.submitBtn(T("btn_next"));
      html += "</form>";
    } else if (name === "acres") {
      html += line(T("ob_acre_q"), "h2");
      html += '<form data-form="obAcres" novalidate>';
      html += ui.field("f-acres", T("ob_acre_q"), '<input id="f-acres" name="acres" type="text" inputmode="decimal" maxlength="6" autocomplete="off" value="' + esc(a.acres || "") + '">', T("acre_hint"));
      html += ui.errBox();
      html += ui.submitBtn(T("btn_next"));
      html += "</form>";
    } else if (name === "source") {
      html += line(T("ob_src_q"), "h2");
      SOURCES.forEach(function (s) {
        html += ui.optRow(T("src_" + s), { action: "obPick", key: "source", val: s }, a.source === s);
      });
    } else if (name === "lasts") {
      html += line(T("ob_last_q"), "h2");
      LASTS.forEach(function (s) {
        html += ui.optRow(T("last_" + s), { action: "obPick", key: "lasts", val: s }, a.lasts === s);
      });
    } else if (name === "pump") {
      html += line(T("ob_pump_q"), "h2");
      html += '<form data-form="obPump" novalidate>';
      html += ui.field("f-pump", T("ob_pump_q"), '<input id="f-pump" name="pump" type="text" inputmode="decimal" maxlength="4" autocomplete="off" value="' + esc(a.pump || "") + '">', T("pump_hint"));
      html += ui.errBox();
      html += ui.submitBtn(T("btn_save"));
      html += "</form>";
    }

    html += "</section>";
    return html;
  }

  /* ---------- dashboard ---------- */
  function farmLines(farm) {
    var rows = [];
    rows.push(T("lbl_type") + ": " + T("val_type_" + farm.type));
    rows.push(T("lbl_soil") + ": " + T(soilKey(farm.soil)));
    var phText = farm.ph.value !== null ? String(farm.ph.value) : T(phShortKey(farm.ph.kind));
    rows.push(T("lbl_ph") + ": " + phText);
    rows.push(T("lbl_acres") + ": " + farm.acres + " " + T("unit_acre"));
    var water = T("src_" + farm.source);
    if (farm.source !== "rain" && farm.lasts) water += ", " + T("last_" + farm.lasts);
    rows.push(T("lbl_water") + ": " + water);
    if (farm.source !== "rain" && farm.pump) {
      rows.push(T("lbl_pump") + ": " + farm.pump + " " + T("unit_hours"));
    }
    return rows;
  }

  function dashboard() {
    var user = KS.Store.currentUser();
    var html = '<section class="screen">';
    html += line(T("dash_hello", { name: user.name }), "h2");

    var chosen = user.farm.selected || [];
    var nextKey = chosen.length === 0 ? "next_choose" : user.rain.length === 0 ? "next_rain" : "next_keep";
    html += '<div class="card next"><div class="cardtitle">' + esc(T("dash_next_title")) + "</div>" + line(T(nextKey), "") + "</div>";

    if (chosen.length > 0) {
      html += '<div class="card"><div class="cardtitle">' + esc(T("dash_mychoice")) + "</div>";
      var nowMonth = new Date().getMonth() + 1;
      chosen.forEach(function (s) {
        var c = KS.crops.get(s.id);
        if (!c) return;
        var text =
          s.sowMonth === nowMonth
            ? T("mychoice_now", { crop: T(c.nameKey) })
            : T("mychoice_line", { crop: T(c.nameKey), month: KS.i18n.monthName(ui.lang(), s.sowMonth - 1) });
        html += line(text, "");
      });
      html += "</div>";
    }

    html += '<div class="card"><div class="cardtitle">' + esc(T("dash_farm")) + "</div>";
    farmLines(user.farm).forEach(function (r) {
      html += line(r, "small");
    });
    html += "</div>";

    html += '<div class="optrow"><button type="button" class="opt primary" data-action="goSuggest">🌱 ' + esc(T("dash_suggest")) + "</button>" + ui.speakBtn(T("dash_suggest")) + "</div>";
    html += '<div class="optrow"><button type="button" class="opt" data-action="goRain">🌧️ ' + esc(T("dash_rain")) + "</button>" + ui.speakBtn(T("dash_rain")) + "</div>";
    html += '<div class="optrow"><button type="button" class="opt" data-action="goHistory">📅 ' + esc(T("dash_history")) + "</button>" + ui.speakBtn(T("dash_history")) + "</div>";
    html += '<div class="optrow"><button type="button" class="opt" data-action="editFarm">🌾 ' + esc(T("dash_edit_farm")) + "</button>" + ui.speakBtn(T("dash_edit_farm")) + "</div>";
    html += '<div class="row">' + ui.btn("🌐 " + T("dash_lang"), "changeLang", "ghost") + ui.btn(T("btn_logout"), "logout", "ghost") + "</div>";
    html += "</section>";
    return html;
  }

  /* ---------- rain ---------- */
  function rain() {
    var today = KS.Store.todayISO();
    var html = '<section class="screen">' + backBtn();
    html += line(T("rain_title"), "h2");
    html += '<form data-form="rain" novalidate>';
    html += ui.field("f-date", T("rain_date_q"), '<input id="f-date" name="date" type="date" max="' + today + '" value="' + today + '">');
    html += ui.field("f-mm", T("rain_mm_q"), '<input id="f-mm" name="mm" type="text" inputmode="decimal" maxlength="6" autocomplete="off">', T("rain_hint"));
    html += ui.errBox();
    html += ui.submitBtn(T("btn_save"));
    html += "</form>";

    html += line(T("rain_list_title"), "h3");
    var list = KS.Store.rainSorted().slice(0, 10);
    if (list.length === 0) {
      html += line(T("rain_empty"), "hint");
    } else {
      list.forEach(function (r) {
        var text = T("rain_entry", { date: formatDate(r.date), mm: r.mm });
        if (ui.state.pendingDelete === r.id) {
          html += '<div class="card warn">' + line(T("confirm_delete") + " " + text, "");
          html += '<div class="row">' + ui.btn(T("confirm_yes"), "delYes", "danger", ' data-val="' + esc(r.id) + '"') + ui.btn(T("btn_cancel"), "delNo", "ghost") + "</div></div>";
        } else {
          html +=
            '<div class="entry">' +
            '<div class="line"><p>' + esc(text) + "</p>" + ui.speakBtn(text) + "</div>" +
            '<button type="button" class="btn small danger" data-action="delAsk" data-val="' + esc(r.id) + '">' + esc(T("btn_delete")) + "</button></div>";
        }
      });
    }
    html += "</section>";
    return html;
  }

  /* ---------- history by year ---------- */
  function history() {
    var years = KS.Store.rainYears();
    var html = '<section class="screen">' + backBtn();
    html += line(T("hist_title"), "h2");
    if (years.length === 0) {
      html += line(T("hist_none"), "hint");
      html += "</section>";
      return html;
    }
    if (!ui.state.histYear || years.indexOf(ui.state.histYear) === -1) ui.state.histYear = years[0];
    html += line(T("hist_year_q"), "small");
    html += '<div class="years">';
    years.forEach(function (y) {
      html += '<button type="button" class="chip ' + (y === ui.state.histYear ? "sel" : "") + '" data-action="pickYear" data-val="' + y + '">' + y + "</button>";
    });
    html += "</div>";

    var sum = KS.Store.rainSummary(ui.state.histYear);
    html += '<div class="card">' + line(T("hist_total", { year: ui.state.histYear, mm: sum.total, days: sum.days }), "");
    var max = 0;
    sum.months.forEach(function (v) {
      if (v > max) max = v;
    });
    sum.months.forEach(function (v, i) {
      if (v <= 0) return;
      var text = T("hist_month", { month: KS.i18n.monthName(ui.lang(), i), mm: v });
      var pct = max > 0 ? Math.max(4, Math.round((v / max) * 100)) : 0;
      html += '<div class="monthrow"><div class="line"><p>' + esc(text) + "</p>" + ui.speakBtn(text) + '</div><div class="bar"><div class="barfill" style="width:' + pct + '%"></div></div></div>';
    });
    html += "</div></section>";
    return html;
  }

  /* ---------- crop and fruit suggestions ---------- */
  function rupees(n) {
    return Number(n).toLocaleString("en-IN");
  }

  // turns one reason from the engine into a sentence in the farmer's language
  function reasonText(r) {
    var p = {};
    var src = r.params || {};
    Object.keys(src).forEach(function (k) {
      p[k] = src[k];
    });
    if (src.soilKey) {
      var nm = T(soilKey(src.soilKey));
      p.soil = ui.lang() === "en" ? nm.toLowerCase() : nm;
    }
    if (src.p !== undefined && /^r_profit/.test(r.key)) p.p = rupees(src.p);
    if (src.price !== undefined) p.price = rupees(src.price);
    return T(r.key, p);
  }

  var TONE_ICON = { good: "✅", warn: "⚠️", bad: "❌" };
  var VERDICT_ICON = { good: "✅", maybe: "⚠️", no: "❌" };

  function reasonLine(r) {
    var text = reasonText(r);
    return (
      '<div class="line reason ' + r.tone + '"><span class="ico" aria-hidden="true">' + TONE_ICON[r.tone] + "</span><p>" + esc(text) + "</p>" + ui.speakBtn(text) + "</div>"
    );
  }

  function suggest() {
    var user = KS.Store.currentUser();
    var farm = user.farm;
    if (!ui.state.planMonth) ui.state.planMonth = new Date().getMonth() + 1;
    var planMonth = ui.state.planMonth;
    var results = KS.engine.recommend(farm, planMonth);
    var chosen = farm.selected || [];

    var html = '<section class="screen">' + backBtn();
    html += line(T("sug_title"), "h2");

    // when to plant
    html += line(T("sug_month_q"), "small");
    html += '<div class="years months">';
    for (var m = 1; m <= 12; m++) {
      html += '<button type="button" class="chip ' + (m === planMonth ? "sel" : "") + '" data-action="pickMonth" data-val="' + m + '">' + esc(KS.i18n.monthName(ui.lang(), m - 1)) + "</button>";
    }
    html += "</div>";

    // the farmer's water
    html += '<div class="card"><div class="cardtitle">' + esc(T("sug_water_title")) + "</div>";
    if (farm.source === "rain") {
      html += line(T("sug_water_none"), "small");
    } else {
      var mm = Math.round(KS.engine.supplyMmPerDay(farm) * 10) / 10;
      html += line(T("sug_water_line", { mm: mm, acres: farm.acres }), "small");
      html += line(T("sug_assume", { lps: KS.engine.FLOW_LPS[farm.source] }), "hint");
    }
    html += "</div>";

    // one card per plant, best first
    results.forEach(function (r) {
      var isChosen = chosen.some(function (s) {
        return s.id === r.id;
      });
      html += '<div class="card crop ' + r.verdict + '">';
      html += line(T(r.nameKey), "h3");
      var verdictText = T("verdict_" + r.verdict);
      html +=
        '<div class="line"><span class="badge ' + r.verdict + '">' + VERDICT_ICON[r.verdict] + " " + esc(verdictText) + "</span>" + ui.speakBtn(verdictText) + "</div>";
      var when;
      if (r.rightNow) when = T("card_now");
      else if (r.monthsAway === 1) when = T("card_wait1", { month: KS.i18n.monthName(ui.lang(), r.sowMonth - 1) });
      else when = T("card_wait", { month: KS.i18n.monthName(ui.lang(), r.sowMonth - 1), n: r.monthsAway });
      html += line(when, "small");
      r.reasons.forEach(function (x) {
        html += reasonLine(x);
      });
      html +=
        '<button type="button" class="btn ' + (isChosen ? "chosen" : "primary") + '" data-action="toggleCrop" data-val="' + esc(r.id) + '">' +
        esc(isChosen ? T("btn_chosen") : T("btn_choose")) +
        "</button>";
      html += "</div>";
    });

    var dateText = KS.i18n.monthName(ui.lang(), KS.crops.dataMonth) + " " + KS.crops.dataYear;
    html += line(T("sug_disclaimer", { date: dateText }), "hint");
    html += "</section>";
    return html;
  }

  KS.screens = {
    suggest: suggest,
    language: language,
    welcome: welcome,
    register: register,
    login: login,
    onboarding: onboarding,
    dashboard: dashboard,
    rain: rain,
    history: history,
    obSteps: obSteps
  };
})();
