/* Krishi Sathi - the brain of the app: screens, taps, forms. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});
  var ui = KS.ui;
  var Store = KS.Store;
  var Speech = KS.Speech;
  var state = ui.state;
  var T = ui.T;

  var interacted = false; // browsers only allow voice after the person has tapped

  /* ---------- helpers ---------- */
  var DEV = { "०": "0", "१": "1", "२": "2", "३": "3", "४": "4", "५": "5", "६": "6", "७": "7", "८": "8", "९": "9" };

  // turns Marathi/Hindi digits into normal digits, comma into dot
  function normalize(s) {
    return String(s || "")
      .replace(/[०-९]/g, function (c) {
        return DEV[c];
      })
      .replace(/,/g, ".")
      .replace(/\s+/g, "")
      .trim();
  }

  function isNum(s) {
    return /^\d+(\.\d+)?$/.test(s);
  }

  function val(form, name) {
    var el = form.elements[name];
    return el ? el.value : "";
  }

  function go(screen) {
    state.screen = screen;
    state.pendingDelete = null;
    render();
  }

  // keepPlace = true: stay where the farmer is on the page (used when choosing a plant at the bottom of a long list)
  function render(keepPlace) {
    var app = document.getElementById("app");
    if (!app) return;
    Speech.stop();
    var y = window.pageYOffset || 0;
    app.innerHTML = KS.screens[state.screen]();
    document.documentElement.lang = ui.lang();
    if (keepPlace === true) {
      window.scrollTo(0, y);
      return;
    }
    window.scrollTo(0, 0);
    if (interacted && state.screen !== "language") {
      var first = app.querySelector(".line.h1 .speak, .line.h2 .speak");
      if (first) Speech.say(first.getAttribute("data-say"), first.getAttribute("data-lang"));
    }
  }

  function startOnboarding(prefill) {
    var a = {};
    if (prefill) {
      Object.keys(prefill).forEach(function (k) {
        a[k] = prefill[k];
      });
    }
    state.ob = { step: 0, a: a };
    go("onboarding");
  }

  function homeScreen() {
    var user = Store.currentUser();
    if (!user) return "welcome";
    if (!user.farm) {
      state.ob = { step: 0, a: {} };
      return "onboarding";
    }
    return "dashboard";
  }

  /* ---------- onboarding logic ---------- */
  function advance() {
    var ob = state.ob;
    var steps = KS.screens.obSteps(ob.a);
    if (ob.step >= steps.length - 1) {
      finishOnboarding();
    } else {
      ob.step++;
      render();
    }
  }

  function finishOnboarding() {
    var a = state.ob.a;
    var rainOnly = a.source === "rain";
    var ok = a.type && a.soil && a.ph && a.acres && a.source && (rainOnly || (a.lasts && a.pump));
    if (!ok) {
      // something was skipped, send the person back to the first empty step
      var steps = KS.screens.obSteps(a);
      for (var i = 0; i < steps.length; i++) {
        var k = steps[i] === "ph" ? "ph" : steps[i] === "acres" ? "acres" : steps[i] === "pump" ? "pump" : steps[i];
        if (!a[k]) {
          state.ob.step = i;
          break;
        }
      }
      render();
      return;
    }
    // keep earlier choices, but only plants of the same kind (crops vs fruit trees)
    var keep = (a.selected || []).filter(function (s) {
      var c = KS.crops.get(s.id);
      return c && c.type === a.type;
    });
    Store.saveFarm({
      type: a.type,
      soil: a.soil,
      ph: a.ph,
      acres: a.acres,
      source: a.source,
      lasts: rainOnly ? null : a.lasts,
      pump: rainOnly ? null : a.pump,
      selected: keep,
      updatedAt: new Date().toISOString()
    });
    go("dashboard");
  }

  function obPick(key, value) {
    var a = state.ob.a;
    if (key === "ph") {
      a.ph = { kind: value, value: null };
    } else {
      a[key] = value;
    }
    if (key === "source" && value === "rain") {
      a.lasts = null;
      a.pump = null;
    }
    advance();
  }

  /* ---------- choosing plants (maximum 2) ---------- */
  function toggleCrop(id) {
    var user = Store.currentUser();
    if (!user || !user.farm) return;
    var crop = KS.crops.get(id);
    if (!crop) return;
    var sel = (user.farm.selected || []).slice();
    var at = -1;
    sel.forEach(function (s, i) {
      if (s.id === id) at = i;
    });
    if (at !== -1) {
      sel.splice(at, 1);
      Store.setSelected(sel);
      render(true);
      ui.toast(T("choice_removed"));
      return;
    }
    if (sel.length >= 2) {
      ui.toast(T("err_max2"));
      Speech.say(T("err_max2"), ui.langCode());
      return;
    }
    var plan = KS.engine.evaluate(crop, user.farm, state.planMonth || new Date().getMonth() + 1);
    sel.push({ id: id, sowMonth: plan.sowMonth });
    Store.setSelected(sel);
    render(true);
    ui.toast(T("choice_saved"));
    Speech.say(T("choice_saved"), ui.langCode());
  }

  /* ---------- back button ---------- */
  function goBack() {
    var s = state.screen;
    if (s === "onboarding") {
      if (state.ob.step > 0) {
        state.ob.step--;
        render();
      } else if (Store.currentUser() && Store.currentUser().farm) {
        go("dashboard");
      } else {
        // new user who has not finished setup: nowhere to go back to
        render();
      }
    } else if (s === "register" || s === "login") {
      go("welcome");
    } else if (s === "rain" || s === "history" || s === "suggest") {
      go("dashboard");
    } else {
      render();
    }
  }

  /* ---------- clicks ---------- */
  function onClick(e) {
    var target = e.target;
    var sayEl = target.closest ? target.closest("[data-say]") : null;
    if (sayEl) {
      interacted = true;
      var ok = Speech.say(sayEl.getAttribute("data-say"), sayEl.getAttribute("data-lang"));
      if (!ok) ui.toast(T("novoice"));
      return;
    }
    var el = target.closest ? target.closest("[data-action]") : null;
    if (!el) return;
    interacted = true;
    var action = el.getAttribute("data-action");
    var value = el.getAttribute("data-val");

    switch (action) {
      case "setLang":
        state.lang = value;
        Store.setLang(value);
        if (state.langFrom) {
          var back = state.langFrom;
          state.langFrom = null;
          go(back === "onboarding" ? "onboarding" : back);
        } else {
          go(homeScreen());
        }
        break;
      case "changeLang":
        state.langFrom = state.screen;
        go("language");
        break;
      case "goRegister":
        go("register");
        break;
      case "goLogin":
        go("login");
        break;
      case "goRain":
        go("rain");
        break;
      case "goHistory":
        state.histYear = null;
        go("history");
        break;
      case "goSuggest":
        state.planMonth = null;
        go("suggest");
        break;
      case "pickMonth":
        state.planMonth = parseInt(value, 10);
        render(true);
        break;
      case "toggleCrop":
        toggleCrop(value);
        break;
      case "editFarm":
        var u = Store.currentUser();
        startOnboarding(u && u.farm ? u.farm : null);
        break;
      case "back":
        goBack();
        break;
      case "logout":
        Store.logout();
        go("welcome");
        break;
      case "obPick":
        obPick(el.getAttribute("data-key"), value);
        break;
      case "pickYear":
        state.histYear = value;
        render();
        break;
      case "delAsk":
        state.pendingDelete = value;
        render();
        break;
      case "delNo":
        state.pendingDelete = null;
        render();
        break;
      case "delYes":
        Store.deleteRain(value);
        state.pendingDelete = null;
        render();
        break;
      default:
        break;
    }
  }

  /* ---------- forms ---------- */
  function onSubmit(e) {
    var form = e.target;
    var kind = form && form.getAttribute ? form.getAttribute("data-form") : null;
    if (!kind) return;
    e.preventDefault();
    interacted = true;
    ui.clearErr();

    if (kind === "register") return submitRegister(form);
    if (kind === "login") return submitLogin(form);
    if (kind === "obPh") return submitPh(form);
    if (kind === "obAcres") return submitAcres(form);
    if (kind === "obPump") return submitPump(form);
    if (kind === "rain") return submitRain(form);
  }

  function submitRegister(form) {
    var name = val(form, "name").trim();
    var village = val(form, "village").trim();
    var mobile = normalize(val(form, "mobile"));
    var pin = normalize(val(form, "pin"));
    var consent = form.elements.consent && form.elements.consent.checked;

    if (!name) return ui.showErr(T("err_name"));
    if (!/^\d{10}$/.test(mobile)) return ui.showErr(T("err_mobile"));
    if (!/^\d{4}$/.test(pin)) return ui.showErr(T("err_pin"));
    if (!consent) return ui.showErr(T("err_consent"));

    var res = Store.register({ name: name, village: village, mobile: mobile, pin: pin });
    if (!res.ok) return ui.showErr(T("err_exists"));
    startOnboarding(null);
  }

  function submitLogin(form) {
    var mobile = normalize(val(form, "mobile"));
    var pin = normalize(val(form, "pin"));
    if (!/^\d{10}$/.test(mobile)) return ui.showErr(T("err_mobile"));
    if (!/^\d{4}$/.test(pin)) return ui.showErr(T("err_pin"));
    var res = Store.login(mobile, pin);
    if (!res.ok) return ui.showErr(T("err_login"));
    go(homeScreen());
  }

  function submitPh(form) {
    var raw = normalize(val(form, "ph"));
    if (!raw) return ui.showErr(T("err_pick"));
    if (!isNum(raw)) return ui.showErr(T("err_ph"));
    var v = parseFloat(raw);
    if (v < 3 || v > 10) return ui.showErr(T("err_ph"));
    v = Math.round(v * 10) / 10;
    var kind = v < 6.5 ? "acid" : v <= 7.5 ? "neutral" : "alkaline";
    state.ob.a.ph = { kind: kind, value: v };
    advance();
  }

  function submitAcres(form) {
    var raw = normalize(val(form, "acres"));
    if (!isNum(raw)) return ui.showErr(T("err_acre"));
    var v = parseFloat(raw);
    if (v < 0.1 || v > 500) return ui.showErr(T("err_acre"));
    state.ob.a.acres = Math.round(v * 100) / 100;
    advance();
  }

  function submitPump(form) {
    var raw = normalize(val(form, "pump"));
    if (!isNum(raw)) return ui.showErr(T("err_pump"));
    var v = parseFloat(raw);
    if (v < 1 || v > 24) return ui.showErr(T("err_pump"));
    state.ob.a.pump = Math.round(v * 10) / 10;
    advance();
  }

  function submitRain(form) {
    var date = val(form, "date");
    var rawMm = normalize(val(form, "mm"));
    if (!date) return ui.showErr(T("err_date"));
    if (!Store.isValidISODate(date)) return ui.showErr(T("err_date"));
    if (date > Store.todayISO()) return ui.showErr(T("err_future"));
    if (!isNum(rawMm)) return ui.showErr(T("err_mm"));
    var mm = parseFloat(rawMm);
    if (mm < 0.1 || mm > 500) return ui.showErr(T("err_mm"));
    Store.addRain(date, Math.round(mm * 10) / 10);
    render();
    ui.toast(T("rain_saved"));
    Speech.say(T("rain_saved"), ui.langCode());
  }

  /* ---------- start ---------- */
  function boot() {
    state.lang = Store.getLang();
    var app = document.getElementById("app");
    if (!app) return;
    app.addEventListener("click", onClick);
    app.addEventListener("submit", onSubmit);
    if (!state.lang || !KS.i18n.LANGS[state.lang]) {
      state.lang = null;
      state.screen = "language";
    } else {
      state.screen = homeScreen();
    }
    render();

    if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("sw.js").catch(function () {
          /* offline mode is a bonus, the app still works without it */
        });
      });
    }
  }

  KS.app = { boot: boot, render: render, go: go, normalize: normalize };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
