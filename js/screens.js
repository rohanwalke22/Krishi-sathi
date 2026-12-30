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
    html += '<div class="row">' + ui.btn("🌐 " + T("dash_lang"), "changeLang", "ghost") + ui.btn(T("adm_link"), "goAdmin", "ghost") + "</div>";
    html += "</section>";
    return html;
  }

  /* ---------- admin: the farmers registered on this phone ---------- */
  function admin() {
    var html = '<section class="screen">' + backBtn();
    html += line(T("adm_title"), "h2");
    if (!ui.state.adm.unlocked) {
      var first = !KS.Store.adminHasPin();
      html += line(T(first ? "adm_set_q" : "adm_enter"), "");
      html += '<form data-form="' + (first ? "admSet" : "admOpen") + '" novalidate autocomplete="off">';
      html += ui.field("f-apin", T("adm_pin"), '<input id="f-apin" name="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off">');
      if (first) html += ui.field("f-apin2", T("adm_pin2"), '<input id="f-apin2" name="pin2" type="password" inputmode="numeric" maxlength="4" autocomplete="off">');
      html += ui.errBox();
      html += ui.submitBtn(T(first ? "adm_btn_set" : "adm_btn_open"));
      html += "</form>";
      html += line(T("adm_note"), "hint");
    } else {
      var rows = KS.Store.adminRows();
      html += line(T("adm_note"), "hint");
      html += line(T("adm_count", { n: rows.length }), "h3");
      if (rows.length === 0) html += line(T("adm_none"), "");
      rows.forEach(function (r) {
        var plants = r.plants.length ? r.plants.join(", ") : T("adm_no_plants");
        html += '<div class="card"><div class="cardtitle">' + esc(r.name) + " · " + esc(r.mobile) + "</div>";
        html += line(
          T("adm_row", { village: r.village || "-", acres: r.acres === "" ? "-" : r.acres, plants: plants, ci: r.checkins, ph: r.photochecks, rain: r.rain }),
          "small"
        );
        html += "</div>";
      });
      html += ui.btn(T("adm_csv"), "admCsv", rows.length ? "primary" : "");
      html += ui.btn(T("adm_lock"), "admLock", "");
    }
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
    var steps = ["soil", "ph", "acres", "source"];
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

    if (name === "soil") {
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
    var today = KS.Store.todayISO();
    var anyUnplanted = false;
    var anyDue = false;
    chosen.forEach(function (s) {
      if (!s.plantedOn) {
        anyUnplanted = true;
        return;
      }
      var last = KS.Store.lastCheckinDate(s.id);
      if (!last || KS.advice.daysBetween(last, today) >= 7) anyDue = true;
    });
    var nextKey =
      chosen.length === 0 ? "next_choose" : anyUnplanted ? "next_plant" : anyDue ? "next_checkin" : user.rain.length === 0 ? "next_rain" : "next_keep";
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
        html += line(s.plantedOn ? T("planted_on", { date: formatDate(s.plantedOn) }) : T("not_planted"), "small");
      });
      html += "</div>";
    }

    html += '<div class="card"><div class="cardtitle">' + esc(T("dash_farm")) + "</div>";
    farmLines(user.farm).forEach(function (r) {
      html += line(r, "small");
    });
    html += "</div>";

    var suggestCls = chosen.length === 0 ? "opt primary" : "opt";
    if (chosen.length > 0) {
      html += '<div class="optrow"><button type="button" class="opt primary" data-action="goCheckin">📋 ' + esc(T("dash_checkin")) + "</button>" + ui.speakBtn(T("dash_checkin")) + "</div>";
    }
    html += '<div class="optrow"><button type="button" class="opt" data-action="goPhoto">📷 ' + esc(T("dash_photo")) + "</button>" + ui.speakBtn(T("dash_photo")) + "</div>";
    html += '<div class="optrow"><button type="button" class="' + suggestCls + '" data-action="goSuggest">🌱 ' + esc(T("dash_suggest")) + "</button>" + ui.speakBtn(T("dash_suggest")) + "</div>";
    if (KS.library) html += '<div class="optrow"><button type="button" class="opt" data-action="goLibrary">' + esc(KS.library.ui(ui.lang(), "dash")) + "</button>" + ui.speakBtn(KS.library.ui(ui.lang(), "dash")) + "</div>";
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

  /* ---------- plant problems and official advice (js/library.js) ---------- */
  function libLine(text, cls) {
    return line(text, cls);
  }
  function libButtonForPhoto(crop) {
    if (!crop || !KS.library || !KS.library.has(crop.id)) return "";
    var txt = KS.library.ui(ui.lang(), "from_photo");
    return '<div class="optrow"><button type="button" class="opt" data-action="libFromPhoto">' + esc(txt) + "</button>" + ui.speakBtn(txt) + "</div>";
  }
  // link to the official guide (PDF) of the plant, with the note about products we left out
  function govLink(docKey, lg) {
    var src = docKey && KS.library.SOURCES[docKey];
    if (!src) return "";
    var note = KS.library.ui(lg, "gov_note");
    return (
      '<div class="card govlink">' +
      libLine(KS.library.ui(lg, "gov_link"), "small") +
      '<a class="btn primary govbtn" href="' + esc(src.url) + '" target="_blank" rel="noopener noreferrer">📄 ' + esc(src.title) + " — " + esc(KS.library.ui(lg, "gov_open")) + "</a>" +
      '<p class="credit govurl">' + esc(src.url) + "</p>" +
      libLine(note, "hint") +
      "</div>"
    );
  }

  function library() {
    var L = KS.library;
    var lg = ui.lang();
    var lib = ui.state.lib;
    var html = '<section class="screen">' + backBtn();
    html += libLine(L.ui(lg, "title"), "h2");
    if (!lib.cropId) {
      html += libLine(L.ui(lg, "pick"), "h3");
      html += libLine(L.ui(lg, "pick_note"), "hint");
      KS.crops.list.forEach(function (c) {
        if (L.has(c.id)) html += ui.optRow(T(c.nameKey), { action: "libCrop", val: c.id }, false);
      });
    } else if (!lib.itemId) {
      var crop = KS.crops.get(lib.cropId);
      html += libLine(T(crop.nameKey), "h3");
      html += libLine(L.ui(lg, "intro"), "hint");
      html += libLine(L.ui(lg, "see_more"), "small");
      var items = L.list(lib.cropId);
      if (!items.length) html += libLine(L.ui(lg, "none"), "");
      html += govLink(items.length ? items[0].doc : null, lg);
      items.forEach(function (p) {
        var tag = L.ui(lg, p.kind === "pest" ? "pest" : "disease");
        var label = L.pick(p.name, lg) + " (" + tag + ")";
        html +=
          '<div class="optrow"><button type="button" class="opt libopt" data-action="libItem" data-val="' +
          esc(p.id) +
          '">' +
          (p.img
            ? '<img class="libthumb" src="' + esc(p.img.file) + '" alt="' + esc(L.ui(lg, "photo_alt", { name: L.pick(p.name, lg) })) + '" loading="lazy">'
            : '<span class="libthumb libnone" aria-hidden="true">🌿</span>') +
          '<span class="libname">' +
          esc(label) +
          "</span></button>" +
          ui.speakBtn(label) +
          "</div>";
      });
    } else {
      var P = L.get(lib.itemId);
      html += libLine(L.pick(P.name, lg), "h3");
      html += libLine(L.ui(lg, P.kind === "pest" ? "pest" : "disease"), "small");
      if (P.img) {
        var isrc = L.SOURCES[P.img.doc];
        html +=
          '<figure class="libphoto"><img class="preview libimg" src="' +
          esc(P.img.file) +
          '" alt="' +
          esc(L.ui(lg, "photo_alt", { name: L.pick(P.name, lg) })) +
          '" loading="lazy">';
        html += "<figcaption>" + esc(L.ui(lg, "photo_credit", { doc: isrc.title, page: P.img.page })) + "</figcaption></figure>";
      }
      html += '<div class="card"><div class="cardtitle">' + esc(L.ui(lg, "look")) + "</div>" + libLine(L.pick(P.look, lg), "") + "</div>";
      html += '<div class="card advice do"><div class="cardtitle">' + esc(L.ui(lg, "first")) + "</div>";
      P.steps.forEach(function (k) {
        html += textLine("do", L.pick(L.STEPS[k], lg));
      });
      html += "</div>";
      var chems = L.chems(P);
      html += '<div class="card advice dont"><div class="cardtitle">' + esc(L.ui(lg, "official")) + "</div>";
      if (!chems.length) html += libLine(L.ui(lg, "nochem"), "");
      chems.forEach(function (c) {
        var src = L.SOURCES[c.doc];
        html += libLine(c.ai + " (" + L.ui(lg, c.bio ? "bio" : "chem") + ")", "h3");
        html += libLine(L.ui(lg, "dose", { d: c.dose }), "");
        html += libLine(L.ui(lg, "source", { doc: src.title, page: c.page }), "small");
      });
      if (chems.length) {
        html += libLine(L.ui(lg, "ha"), "small");
        html += libLine(L.ui(lg, "left_out"), "small");
      }
      html += libLine(L.ui(lg, "warn"), "hint");
      html += "</div>";
      html += govLink(P.doc, lg);
      html += ui.btn(L.ui(lg, "back_list"), "libList", "primary");
    }
    html += "</section>";
    return html;
  }

  /* ---------- history by year ---------- */
  function history() {
    var years = KS.Store.allYears();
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
    html += "</div>";

    // weekly check-ins of that year
    var cis = KS.Store.checkinsSorted().filter(function (c) {
      return c.date.slice(0, 4) === ui.state.histYear;
    });
    if (cis.length > 0) {
      html += '<div class="card"><div class="cardtitle">' + esc(T("hist_checkins", { year: ui.state.histYear })) + "</div>";
      cis.forEach(function (c) {
        var crop = KS.crops.get(c.cropId);
        var text = T("hist_ci_line", { date: formatDate(c.date), crop: crop ? T(crop.nameKey) : c.cropId, action: T("act_" + c.action) });
        html += line(text, "small");
      });
      html += "</div>";
    }
    var pcs = KS.Store.photoChecksSorted().filter(function (c) {
      return c.date.slice(0, 4) === ui.state.histYear;
    });
    if (pcs.length > 0) {
      html += '<div class="card"><div class="cardtitle">' + esc(T("hist_photo", { year: ui.state.histYear })) + "</div>";
      pcs.forEach(function (c) {
        var pc = c.cropId ? KS.crops.get(c.cropId) : null;
        var dq = KS.photo.DETAIL[c.what];
        var dk = "";
        if (dq)
          dq.opts.forEach(function (o) {
            if (o[0] === c.detail) dk = o[1];
          });
        var text = c.ai
          ? T("hist_ph_ai", { date: formatDate(c.date), crop: pc ? T(pc.nameKey) : T("ph_any_plant"), problem: c.detail, urg: T("ph_urg_" + c.urgency) })
          : T("hist_ph_line", {
              date: formatDate(c.date),
              crop: pc ? T(pc.nameKey) : T("ph_any_plant"),
              what: dk ? T(dk) : "",
              urg: T("ph_urg_" + c.urgency)
            });
        html += line(text, "small");
      });
      html += "</div>";
    }
    html += "</section>";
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

  // one plant card (used by the tabs and by the search)
  function planCard(r, isChosen, showKind) {
    var html = '<div class="card crop ' + r.verdict + '">';
    html += line(T(r.nameKey), "h3");
    if (showKind) html += line(T("val_type_" + r.kind), "small");
    var verdictText = T("verdict_" + r.verdict);
    html += '<div class="line"><span class="badge ' + r.verdict + '">' + VERDICT_ICON[r.verdict] + " " + esc(verdictText) + "</span>" + ui.speakBtn(verdictText) + "</div>";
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
    return html + "</div>";
  }

  // does the plant's name (in any of the 3 languages) contain what the farmer typed?
  function nameMatches(nameKey, q) {
    var n = KS.i18n.STR[nameKey];
    if (!n) return false;
    return ["en", "mr", "hi"].some(function (l) {
      return typeof n[l] === "string" && n[l].toLowerCase().indexOf(q) !== -1;
    });
  }

  // the list under the search box: the search result over all three kinds, or the plants of the chosen tab
  function sugResults() {
    var user = KS.Store.currentUser();
    var farm = user.farm;
    var planMonth = ui.state.planMonth || new Date().getMonth() + 1;
    var chosen = farm.selected || [];
    function isCh(id) {
      return chosen.some(function (s) {
        return s.id === id;
      });
    }
    function run(kind) {
      var fv = {};
      Object.keys(farm).forEach(function (k) {
        fv[k] = farm[k];
      });
      fv.type = kind;
      return KS.engine.recommend(fv, planMonth).map(function (r) {
        r.kind = kind;
        return r;
      });
    }
    var q = (ui.state.sugQuery || "").trim().toLowerCase();
    var html = "";
    if (q) {
      var found = [];
      ["crop", "vegetable", "fruit"].forEach(function (k) {
        run(k).forEach(function (r) {
          if (nameMatches(r.nameKey, q)) found.push(r);
        });
      });
      // names that start with the letters come first, then the best-suited
      function starts(r) {
        var n = KS.i18n.STR[r.nameKey];
        return ["en", "mr", "hi"].some(function (l) {
          return typeof n[l] === "string" && n[l].toLowerCase().indexOf(q) === 0;
        });
      }
      found.sort(function (x, y) {
        return (starts(y) ? 1 : 0) - (starts(x) ? 1 : 0) || y.score - x.score;
      });
      html += '<div class="line"><p class="small">' + esc(found.length ? T("sug_found", { n: found.length }) : T("sug_none")) + "</p>" + ui.speakBtn(found.length ? T("sug_found", { n: found.length }) : T("sug_none")) + "</div>";
      found.forEach(function (r) {
        html += planCard(r, isCh(r.id), true);
      });
      html += '<button type="button" class="btn" data-action="sugClear">' + esc(T("sug_clear")) + "</button>";
      return html;
    }
    var kind = ui.state.sugKind === "fruit" || ui.state.sugKind === "vegetable" ? ui.state.sugKind : "crop";
    // a long list is cut to the best 5, but the plants already chosen always show.
    var SHOW_FIRST = 5;
    var hidden = 0;
    run(kind).forEach(function (r, idx) {
      var ch = isCh(r.id);
      if (!ui.state.sugAll && idx >= SHOW_FIRST && !ch) {
        hidden++;
        return;
      }
      html += planCard(r, ch, false);
    });
    if (hidden > 0) html += '<button type="button" class="btn" data-action="sugAll">' + esc(T("sug_show_all", { n: hidden })) + "</button>";
    return html;
  }

  function suggest() {
    var user = KS.Store.currentUser();
    var farm = user.farm;
    if (!ui.state.planMonth) ui.state.planMonth = new Date().getMonth() + 1;
    var planMonth = ui.state.planMonth;
    // crops and fruit trees are two tabs on the same farm: nothing is asked again
    var kind = ui.state.sugKind === "fruit" || ui.state.sugKind === "vegetable" ? ui.state.sugKind : "crop";

    var html = '<section class="screen">' + backBtn();
    html += line(T("sug_title"), "h2");

    // one search box for all three kinds: type a few letters, every plant with them in its name shows
    html +=
      '<div class="searchrow"><label class="visually-hidden" for="f-search">' + esc(T("sug_search_label")) + '</label>' +
      '<input id="f-search" class="searchbox" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="🔍 ' + esc(T("sug_search_ph")) +
      '" value="' + esc(ui.state.sugQuery || "") + '"></div>';
    var searching = !!(ui.state.sugQuery || "").trim();
    html += '<div id="sugKinds"' + (searching ? " hidden" : "") + ">";
    html += '<div class="years kinds">';
    ["crop", "vegetable", "fruit"].forEach(function (k) {
      html += '<button type="button" class="chip ' + (k === kind ? "sel" : "") + '" data-action="pickKind" data-val="' + k + '">' + esc(T("val_type_" + k)) + "</button>";
    });
    html += "</div></div>";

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

    html += '<div id="sugResults">' + sugResults() + "</div>";
    var dateText = KS.i18n.monthName(ui.lang(), KS.crops.dataMonth) + " " + KS.crops.dataYear;
    html += line(T("sug_disclaimer", { date: dateText }), "hint");
    html += "</section>";
    return html;
  }

  /* ---------- weekly check-in ---------- */
  var QUESTIONS = [
    { id: "moisture", q: "q_moisture", opts: [["dry", "m_dry"], ["ok", "m_ok"], ["wet", "m_wet"]] },
    { id: "leaves", q: "q_leaves", opts: [["green", "l_green"], ["yellow", "l_yellow"], ["droop", "l_droop"], ["spots", "l_spots"]] },
    { id: "weeds", q: "q_weeds", opts: [["few", "w_few"], ["many", "w_many"]] },
    { id: "pests", q: "q_pests", opts: [["no", "p_no"], ["yes", "p_yes"]] },
    { id: "watered", q: "q_watered", opts: [["today", "wt_today"], ["few", "wt_few"], ["week", "wt_week"], ["more", "wt_more"]] }
  ];

  // a line of free text (from the AI) with the same look and a speaker button
  function textLine(kind, text) {
    var icon = kind === "do" ? "✅" : "⛔";
    return '<div class="line reason ' + (kind === "do" ? "good" : "bad") + '"><span class="ico" aria-hidden="true">' + icon + "</span><p>" + esc(text) + "</p>" + ui.speakBtn(text) + "</div>";
  }

  function adviceLine(item) {
    var text = T(item.key, item.params || {});
    var icon = item.kind === "do" ? "✅" : "⛔";
    return (
      '<div class="line reason ' + (item.kind === "do" ? "good" : "bad") + '"><span class="ico" aria-hidden="true">' + icon + "</span><p>" + esc(text) + "</p>" + ui.speakBtn(text) + "</div>"
    );
  }

  /* ---------- speak-your-answer button (only where the phone can do it) ---------- */
  function voiceBox(tableId) {
    if (!KS.voice || !KS.voice.supported()) return "";
    var v = ui.state.voice;
    var h = '<div class="voice">';
    h +=
      '<div class="optrow"><button type="button" class="opt mic' +
      (v.status === "listening" ? " on" : "") +
      '" data-action="voiceAsk" data-table="' +
      esc(tableId) +
      '">🎤 ' +
      esc(T("v_speak")) +
      "</button>" +
      ui.speakBtn(T("v_speak")) +
      "</div>";
    if (v.status === "listening") h += '<p class="voice-status" role="status">' + esc(T("v_listening")) + "</p>";
    if (v.status === "retry") {
      h += line(T("v_again"), "voice-status");
      if (v.fails >= 2) h += line(T("v_tap_hint"), "hint");
    }
    if (v.status === "denied") h += line(T("v_denied"), "voice-status");
    if (v.status === "err") h += line(T("v_error"), "voice-status");
    h += "</div>";
    return h;
  }

  function checkin() {
    var ci = ui.state.ci;
    var user = KS.Store.currentUser();
    var crop = ci.cropId ? KS.crops.get(ci.cropId) : null;
    var today = KS.Store.todayISO();
    var html = '<section class="screen">' + backBtn();

    if (ci.phase === "pick") {
      html += line(T("ci_title"), "h2");
      html += line(T("ci_pick_q"), "h3");
      (user.farm.selected || []).forEach(function (s) {
        var c = KS.crops.get(s.id);
        if (c) html += ui.optRow(T(c.nameKey), { action: "ciPick", val: s.id }, false);
      });
    } else if (ci.phase === "planted") {
      html += line(T("ci_title"), "h2");
      html += '<form data-form="ciPlanted" novalidate>';
      html += ui.field("f-planted", T("planted_q", { crop: T(crop.nameKey) }), '<input id="f-planted" name="planted" type="date" max="' + today + '" value="' + today + '">');
      html += ui.errBox();
      html += ui.submitBtn(T("btn_save"));
      html += "</form>";
      html += '<div class="optrow"><button type="button" class="opt" data-action="ciNotPlanted">' + esc(T("planted_not")) + "</button>" + ui.speakBtn(T("planted_not")) + "</div>";
    } else if (ci.phase === "place") {
      html += line(T("loc_title"), "h2");
      html += line(T("loc_why"), "hint");
      html += '<div class="optrow"><button type="button" class="opt primary" data-action="ciGps">' + esc(T("loc_gps")) + "</button>" + ui.speakBtn(T("loc_gps")) + "</div>";
      if (ci.locStatus === "wait") html += line(T("loc_wait"), "hint");
      if (ci.locStatus === "err") {
        html += '<div class="err" role="alert"><p>' + esc(T("loc_err")) + "</p>" + ui.speakBtn(T("loc_err")) + "</div>";
      }
      var opts = '<option value="">' + esc(T("loc_choose")) + "</option>";
      KS.places.list.forEach(function (p) {
        opts += '<option value="' + esc(p.id) + '">' + esc(p.name[ui.lang()] || p.name.en) + "</option>";
      });
      html += '<form data-form="ciPlace" novalidate>';
      html += ui.field("f-district", T("loc_pick"), '<select id="f-district" name="district">' + opts + "</select>");
      html += ui.errBox();
      html += ui.submitBtn(T("btn_save"));
      html += "</form>";
      html += '<div class="optrow"><button type="button" class="opt" data-action="ciSkipPlace">' + esc(T("loc_skip")) + "</button>" + ui.speakBtn(T("loc_skip")) + "</div>";
    } else if (ci.phase === "q") {
      var Q = QUESTIONS[ci.q];
      html += '<div class="stepbar"><div class="stepfill" style="width:' + Math.round(((ci.q + 1) / QUESTIONS.length) * 100) + '%"></div></div>';
      html += line(T("ob_step", { n: ci.q + 1, total: QUESTIONS.length }), "small");
      html += line(T(Q.q), "h2");
      html += voiceBox(Q.id);
      Q.opts.forEach(function (o) {
        html += ui.optRow(T(o[1]), { action: "ciAnswer", key: Q.id, val: o[0] }, ci.answers[Q.id] === o[0]);
      });
    } else {
      // result
      if (ci.status !== "done") {
        html += line(T("res_loading"), "hint");
      } else {
        var adv = ci.advice;
        html += line(T("res_title", { crop: T(crop.nameKey) }), "h2");
        if (adv.stage) {
          var sn = T(adv.stage.nameKey);
          html += line(adv.stage.day !== null ? T("res_stage", { stage: sn, d: adv.stage.day }) : T("res_stage_only", { stage: sn }), "small");
        }
        html += '<div class="card">';
        if (adv.weather.available) {
          var wt =
            adv.weather.tmax3 !== null
              ? T("res_weather", { mm: adv.weather.rain3, t: Math.round(adv.weather.tmax3) })
              : T("res_weather_notemp", { mm: adv.weather.rain3 });
          html += line(wt, "small");
        } else {
          html += line(T("res_noweather"), "small");
        }
        html += line(T("res_rain7", { mm: adv.rain7 }), "small");
        html += "</div>";

        var dos = adv.items.filter(function (i) {
          return i.kind === "do";
        });
        var donts = adv.items.filter(function (i) {
          return i.kind === "dont";
        });
        html += '<div class="card advice do"><div class="cardtitle">' + esc(T("res_do")) + "</div>";
        if (dos.length === 0) html += line(T("res_none_do"), "small");
        dos.forEach(function (i) {
          html += adviceLine(i);
        });
        html += "</div>";
        html += '<div class="card advice dont"><div class="cardtitle">' + esc(T("res_dont")) + "</div>";
        if (donts.length === 0) html += line(T("res_none_dont"), "small");
        donts.forEach(function (i) {
          html += adviceLine(i);
        });
        html += "</div>";

        html += line(T("res_next"), "hint");
        if (adv.weather.available) html += '<p class="credit">' + esc(T("res_credit")) + "</p>";
        if ((user.farm.selected || []).length > 1) html += ui.btn(T("res_other"), "ciOther", "");
        html += ui.btn(T("res_done"), "ciDone", "primary");
      }
    }
    html += "</section>";
    return html;
  }

  /* ---------- photo check ---------- */
  function photo() {
    var ph = ui.state.ph;
    var user = KS.Store.currentUser();
    var crop = ph.cropId ? KS.crops.get(ph.cropId) : null;
    var html = '<section class="screen">' + backBtn();

    if (ph.phase === "pick") {
      html += line(T("ph_title"), "h2");
      html += line(T("ph_pick_q"), "h3");
      (user.farm.selected || []).forEach(function (s) {
        var c = KS.crops.get(s.id);
        if (c) html += ui.optRow(T(c.nameKey), { action: "phPick", val: s.id }, false);
      });
    } else if (ph.phase === "photo") {
      html += line(T("ph_title"), "h2");
      html += line(T("ph_photo_q"), "h3");
      html += line(T("ph_photo_tips"), "hint");
      if (ph.photoUrl) html += '<img class="preview" src="' + esc(ph.photoUrl) + '" alt="' + esc(T("ph_alt")) + '">';
      var takeText = T(ph.photoUrl ? "ph_retake" : "ph_take");
      html +=
        '<div class="optrow"><label class="opt primary camera" for="f-photo">📷 ' +
        esc(takeText) +
        "</label>" +
        ui.speakBtn(takeText) +
        "</div>";
      html += '<input id="f-photo" class="visually-hidden" type="file" accept="image/*">';
      var aiOn = KS.ai && KS.ai.enabled();
      html += line(T(aiOn ? "ph_private_ai" : "ph_private"), "hint");
      html += line(T(aiOn ? "ph_honest_ai" : "ph_honest"), "small");
      if (ph.aiError) {
        html += '<div class="err" role="alert"><p>' + esc(T(ph.aiError)) + "</p>" + ui.speakBtn(T(ph.aiError));
        if (ph.aiCode) html += '<p class="small">' + esc(T("ai_code", { c: ph.aiCode })) + "</p>";
        html += "</div>";
      }
      if (aiOn && ph.photoUrl) {
        html += '<div class="optrow"><button type="button" class="opt primary" data-action="phAi">🤖 ' + esc(T("ai_ask")) + "</button>" + ui.speakBtn(T("ai_ask")) + "</div>";
        html += ui.btn(T("ph_guided"), "phContinue", "");
      } else {
        html += ui.btn(T(ph.photoUrl ? "ph_next" : "ph_skip_photo"), "phContinue", ph.photoUrl ? "primary" : "");
      }
      html += libButtonForPhoto(crop);
    } else if (ph.phase === "aiConsent") {
      html += line(T("ai_consent_title"), "h2");
      if (ph.photoUrl) html += '<img class="preview" src="' + esc(ph.photoUrl) + '" alt="' + esc(T("ph_alt")) + '">';
      html += line(T("ai_consent_body"), "");
      html += ui.btn(T("ai_allow"), "phAiAllow", "primary");
      html += ui.btn(T("ai_deny"), "phAiDeny", "");
    } else if (ph.phase === "aiWait") {
      html += line(T("ai_title"), "h2");
      html += '<p class="voice-status" role="status">⏳ ' + esc(T("ai_wait")) + "</p>";
    } else if (ph.phase === "aiResult") {
      var ai = ph.ai;
      html += line(T("ph_res_title", { crop: crop ? T(crop.nameKey) : T("ph_any_plant") }), "h2");
      html += '<div class="card"><div class="cardtitle">' + esc(T("ai_title")) + "</div>";
      html += line(ai.problem, "h3");
      html += line(T("ai_conf_" + ai.confidence), "small");
      html += "</div>";
      html += '<div class="card urg urg-' + ai.urgency + '">' + line(T("ph_urg_" + ai.urgency), "") + "</div>";
      html += '<div class="card advice do"><div class="cardtitle">' + esc(T("res_do")) + "</div>";
      ai.dos.forEach(function (t) {
        html += textLine("do", t);
      });
      html += adviceLine({ kind: "do", key: "pd_kvk" });
      html += "</div>";
      html += '<div class="card advice dont"><div class="cardtitle">' + esc(T("res_dont")) + "</div>";
      ai.donts.forEach(function (t) {
        html += textLine("dont", t);
      });
      html += adviceLine({ kind: "dont", key: "a_dont_spray_blind" });
      html += "</div>";
      if (ai.dropped > 0) html += line(T("ai_trimmed"), "hint");
      html += line(T("ai_warn"), "small");
      html += libButtonForPhoto(crop);
      html += ui.btn(T("ph_guided"), "phContinue", "");
      html += ui.btn(T("ph_again"), "phAgain", "");
      html += ui.btn(T("res_done"), "phDone", "primary");
    } else if (ph.phase === "q") {
      var Q = KS.photo.stepFor(ph.step, ph.answers);
      html += '<div class="stepbar"><div class="stepfill" style="width:' + Math.round(((ph.step + 1) / KS.photo.STEP_COUNT) * 100) + '%"></div></div>';
      html += line(T("ob_step", { n: ph.step + 1, total: KS.photo.STEP_COUNT }), "small");
      html += line(T(Q.q), "h2");
      html += voiceBox(Q.table);
      Q.opts.forEach(function (o) {
        html += ui.optRow(T(o[1]), { action: "phAnswer", key: Q.id, val: o[0] }, ph.answers[Q.id] === o[0]);
      });
    } else {
      var res = ph.result;
      html += line(T("ph_res_title", { crop: crop ? T(crop.nameKey) : T("ph_any_plant") }), "h2");
      var DQ = KS.photo.DETAIL[ph.answers.what];
      var detailKey = "";
      DQ.opts.forEach(function (o) {
        if (o[0] === ph.answers.detail) detailKey = o[1];
      });
      html += line(T(detailKey), "small");
      html += '<div class="card urg urg-' + res.urgency + '">' + line(T("ph_urg_" + res.urgency), "") + "</div>";
      var dos = res.items.filter(function (i) {
        return i.kind === "do";
      });
      var donts = res.items.filter(function (i) {
        return i.kind === "dont";
      });
      html += '<div class="card advice do"><div class="cardtitle">' + esc(T("res_do")) + "</div>";
      dos.forEach(function (i) {
        html += adviceLine(i);
      });
      html += "</div>";
      if (donts.length) {
        html += '<div class="card advice dont"><div class="cardtitle">' + esc(T("res_dont")) + "</div>";
        donts.forEach(function (i) {
          html += adviceLine(i);
        });
        html += "</div>";
      }
      html += line(T("ph_honest"), "hint");
      html += libButtonForPhoto(crop);
      html += ui.btn(T("ph_again"), "phAgain", "");
      html += ui.btn(T("res_done"), "phDone", "primary");
    }
    html += "</section>";
    return html;
  }

  KS.screens = {
    admin: admin,
    photo: photo,
    library: library,
    sugResults: sugResults,
    checkin: checkin,
    QUESTIONS: QUESTIONS,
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
