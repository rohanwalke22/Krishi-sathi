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
    resetVoice();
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
    var ok = a.soil && a.ph && a.acres && a.source && (rainOnly || (a.lasts && a.pump));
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
    // editing the farm never removes the plants the farmer chose
    var keep = (a.selected || []).filter(function (s) {
      return !!KS.crops.get(s.id);
    });
    Store.saveFarm({
      type: a.type || "crop",
      memory: a.memory || {},
      soil: a.soil,
      ph: a.ph,
      acres: a.acres,
      source: a.source,
      lasts: rainOnly ? null : a.lasts,
      pump: rainOnly ? null : a.pump,
      selected: keep,
      location: a.location || null,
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
    var plan = KS.engine.evaluate(crop, user.farm, state.planMonth || new Date().getMonth() + 1);
    sel.push({ id: id, sowMonth: plan.sowMonth });
    Store.setSelected(sel);
    render(true);
    ui.toast(T("choice_saved"));
    Speech.say(T("choice_saved"), ui.langCode());
  }

  /* ---------- weekly check-in ---------- */
  var ciToken = 0; // so a slow weather answer cannot land on a different screen

  function resetCheckin() {
    state.ci = { phase: "pick", cropId: null, q: 0, answers: {}, status: "idle", advice: null, locStatus: null, skipWeather: false };
  }

  function currentSel(id) {
    var u = Store.currentUser();
    var found = null;
    ((u && u.farm && u.farm.selected) || []).forEach(function (s) {
      if (s.id === id) found = s;
    });
    return found;
  }

  // decide which step comes next for the chosen plant
  function ciNextPhase() {
    var ci = state.ci;
    var u = Store.currentUser();
    var sel = currentSel(ci.cropId);
    var crop = KS.crops.get(ci.cropId);
    if (!sel || !crop) {
      ci.phase = "pick";
    } else if (!crop.perennial && !sel.plantedOn) {
      ci.phase = "planted";
    } else if (!u.farm.location && !ci.skipWeather) {
      ci.phase = "place";
    } else {
      ci.phase = "q";
      ci.q = 0;
    }
  }

  function startCheckin() {
    resetCheckin();
    ciToken++;
    var u = Store.currentUser();
    var sel = (u && u.farm && u.farm.selected) || [];
    if (sel.length === 0) return go("suggest");
    if (sel.length === 1) {
      state.ci.cropId = sel[0].id;
      ciNextPhase();
    }
    go("checkin");
  }

  function finishQuestions() {
    var ci = state.ci;
    var u = Store.currentUser();
    var crop = KS.crops.get(ci.cropId);
    var sel = currentSel(ci.cropId);
    var today = Store.todayISO();
    ci.phase = "result";
    ci.status = "loading";
    ci.advice = null;
    var token = ++ciToken;
    render();

    var loc = u.farm.location;
    var wxPromise =
      loc && !ci.skipWeather ? KS.weather.get(loc, { today: today }) : Promise.resolve(null);

    wxPromise.then(function (wx) {
      if (token !== ciToken || state.screen !== "checkin" || state.ci !== ci) return; // the farmer moved on
      var adv = KS.advice.compute({
        crop: crop,
        farm: u.farm,
        plantedOn: sel ? sel.plantedOn || null : null,
        today: today,
        answers: ci.answers,
        forecast: wx,
        rain7: Store.rainLastDays(7, today)
      });
      ci.advice = adv;
      ci.status = "done";
      Store.addCheckin({ date: today, cropId: ci.cropId, action: adv.irrigation.action, answers: ci.answers });
      render();
      ui.toast(T("res_saved"));
    });
  }

  function useLocation(lat, lon, label) {
    Store.setLocation({ lat: Math.round(lat * 100) / 100, lon: Math.round(lon * 100) / 100, label: label });
    ui.toast(T("loc_saved", { place: label }));
    ciNextPhase();
    render();
  }

  function ciGps() {
    var ci = state.ci;
    if (!navigator.geolocation || typeof navigator.geolocation.getCurrentPosition !== "function") {
      ci.locStatus = "err";
      render(true);
      Speech.say(T("loc_err"), ui.langCode());
      return;
    }
    ci.locStatus = "wait";
    render(true);
    var token = ciToken;
    navigator.geolocation.getCurrentPosition(
      function (pos) {
        if (token !== ciToken || state.screen !== "checkin" || state.ci !== ci) return;
        var lat = pos && pos.coords ? pos.coords.latitude : NaN;
        var lon = pos && pos.coords ? pos.coords.longitude : NaN;
        if (!isFinite(lat) || !isFinite(lon) || lat < 5 || lat > 40 || lon < 60 || lon > 100) {
          ci.locStatus = "err";
          render(true);
          Speech.say(T("loc_err"), ui.langCode());
          return;
        }
        useLocation(lat, lon, T("loc_mine"));
      },
      function () {
        if (token !== ciToken || state.screen !== "checkin" || state.ci !== ci) return;
        ci.locStatus = "err";
        render(true);
        Speech.say(T("loc_err"), ui.langCode());
      },
      { timeout: 10000, maximumAge: 600000 }
    );
  }

  /* ---------- speaking an answer ---------- */
  var voiceToken = 0; // so a late answer from the microphone cannot land on another question

  function resetVoice() {
    voiceToken++;
    if (KS.voice) KS.voice.stop();
    state.voice = { status: "idle", fails: 0 };
  }

  // which answer table belongs to the question on screen (null if no question is on screen)
  function currentTable() {
    if (state.screen === "checkin" && state.ci.phase === "q") return KS.screens.QUESTIONS[state.ci.q].id;
    if (state.screen === "photo" && state.ph.phase === "q") {
      var P = KS.photo.stepFor(state.ph.step, state.ph.answers);
      return P ? P.table : null;
    }
    return null;
  }

  function labelFor(opts, val) {
    var out = val;
    opts.forEach(function (o) {
      if (o[0] === val) out = T(o[1]);
    });
    return out;
  }

  function voiceFail() {
    state.voice.fails++;
    state.voice.status = "retry";
    render(true);
    Speech.say(T("v_again"), ui.langCode()); // "I did not understand. Please say it again."
  }

  function voiceAsk(tableId) {
    if (!KS.voice || !KS.voice.supported() || tableId !== currentTable()) return;
    Speech.stop();
    var fails = state.voice.fails;
    var token = ++voiceToken;
    state.voice = { status: "listening", fails: fails };
    render(true);
    KS.voice.listen({
      lang: ui.langCode(),
      onResult: function (texts) {
        if (token !== voiceToken || tableId !== currentTable()) return;
        var v = KS.voice.match(tableId, texts);
        if (!v) return voiceFail();
        if (state.screen === "checkin") {
          var Q = KS.screens.QUESTIONS[state.ci.q];
          ui.toast(T("v_heard", { a: labelFor(Q.opts, v) }));
          ciAnswer(Q.id, v);
        } else {
          var P = KS.photo.stepFor(state.ph.step, state.ph.answers);
          ui.toast(T("v_heard", { a: labelFor(P.opts, v) }));
          phAnswer(P.id, v);
        }
      },
      onError: function (kind) {
        if (token !== voiceToken || tableId !== currentTable()) return;
        if (kind === "nospeech") return voiceFail();
        state.voice.status = kind === "denied" ? "denied" : "err";
        render(true);
        Speech.say(T(kind === "denied" ? "v_denied" : "v_error"), ui.langCode());
      }
    });
  }

  function ciAnswer(key, val) {
    resetVoice();
    state.ci.answers[key] = val;
    if (state.ci.q < KS.screens.QUESTIONS.length - 1) {
      state.ci.q++;
      render();
    } else {
      finishQuestions();
    }
  }

  /* ---------- photo check ---------- */
  function revokePhoto() {
    state.ph.file = null;
    var u = state.ph.photoUrl;
    if (u && /^blob:/.test(u) && window.URL && URL.revokeObjectURL) {
      try {
        URL.revokeObjectURL(u);
      } catch (e) {
        /* nothing to free */
      }
    }
    state.ph.photoUrl = null;
  }

  // a fresh photo check; with two plants the farmer picks one first
  function initPhoto() {
    revokePhoto();
    var u = Store.currentUser();
    var sel = (u && u.farm && u.farm.selected) || [];
    aiToken++; // a late answer from the AI for an earlier photo must not appear
    state.ph = { phase: "photo", cropId: null, photoUrl: null, file: null, step: 0, answers: {}, result: null, ai: null, aiError: null, multi: sel.length > 1 };
    if (sel.length === 1) state.ph.cropId = sel[0].id;
    if (sel.length > 1) state.ph.phase = "pick";
  }

  var aiToken = 0;

  function aiFail(key, code) {
    state.ph.phase = "photo";
    state.ph.aiError = key;
    state.ph.aiCode = code || null;
    render();
    window.scrollTo(0, 0);
  }

  // send the photo to the AI (through the Worker) and show what comes back
  function startAi() {
    var ph = state.ph;
    if (!ph.file) return;
    var token = ++aiToken;
    ph.aiError = null;
    ph.aiCode = null;
    ph.phase = "aiWait";
    render();
    window.scrollTo(0, 0);
    var crop = ph.cropId ? KS.crops.get(ph.cropId) : null;
    KS.ai
      .ask({ file: ph.file, lang: ui.lang(), crop: crop ? KS.i18n.STR[crop.nameKey].en : "" })
      .then(function (r) {
        if (token !== aiToken || state.screen !== "photo" || state.ph !== ph || ph.phase !== "aiWait") return;
        if (!r.ok) {
          return aiFail({ net: "ai_err_net", limit: "ai_err_limit", busy: "ai_err_busy", toobig: "ai_err_big", bad: "ai_err_busy" }[r.error] || "ai_err_busy", r.code || r.error);
        }
        if (r.result.notPlant) return aiFail("ai_notplant", "");
        if (r.result.unclear) return aiFail("ai_unclear", "");
        ph.ai = r.result;
        ph.phase = "aiResult";
        Store.addPhotoCheck({
          date: Store.todayISO(),
          cropId: ph.cropId,
          what: "ai",
          detail: r.result.problem,
          spread: "",
          urgency: r.result.urgency,
          ai: true
        });
        render();
        ui.toast(T("ph_saved"));
      });
  }

  function startPhoto() {
    initPhoto();
    go("photo");
  }

  function phAnswer(key, val) {
    resetVoice();
    var ph = state.ph;
    ph.answers[key] = val;
    if (key === "what") delete ph.answers.detail;
    if (ph.step < KS.photo.STEP_COUNT - 1) {
      ph.step++;
      render();
      return;
    }
    var res = KS.photo.diagnose(ph.answers);
    if (!res) {
      ph.step = 0;
      render();
      return;
    }
    ph.result = res;
    ph.phase = "result";
    Store.addPhotoCheck({
      date: Store.todayISO(),
      cropId: ph.cropId,
      what: ph.answers.what,
      detail: ph.answers.detail,
      spread: ph.answers.spread,
      urgency: res.urgency
    });
    render();
    ui.toast(T("ph_saved"));
  }

  function onPhotoChosen(input) {
    var f = input.files && input.files[0];
    if (!f) return;
    if (!/^image\//.test(f.type || "")) return ui.toast(T("ph_err_notimage"));
    if (f.size > 20 * 1024 * 1024) return ui.toast(T("ph_err_big"));
    revokePhoto();
    state.ph.file = f;
    state.ph.aiError = null;
    if (window.URL && URL.createObjectURL) {
      state.ph.photoUrl = URL.createObjectURL(f);
      render(true);
    } else {
      var ph = state.ph;
      var fr = new FileReader();
      fr.onload = function () {
        if (state.screen !== "photo" || state.ph !== ph) return;
        ph.photoUrl = fr.result;
        render(true);
      };
      fr.readAsDataURL(f);
    }
  }

  /* ---------- back button ---------- */
  function goBack() {
    resetVoice();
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
    } else if (s === "checkin") {
      if (state.ci.phase === "q" && state.ci.q > 0) {
        state.ci.q--;
        render();
      } else {
        ciToken++; // ignore a weather answer that is still on its way
        go("dashboard");
      }
    } else if (s === "admin") {
      state.adm = { unlocked: false };
      go("welcome");
    } else if (s === "photo") {
      var ph = state.ph;
      if (ph.phase === "aiWait" || ph.phase === "aiConsent" || ph.phase === "aiResult") {
        aiToken++;
        ph.phase = "photo";
        render();
      } else if (ph.phase === "q" && ph.step > 0) {
        ph.step--;
        render();
      } else if (ph.phase === "q") {
        ph.phase = "photo";
        render();
      } else if (ph.phase === "photo" && ph.multi) {
        ph.phase = "pick";
        render();
      } else {
        revokePhoto();
        go("dashboard");
      }
    } else if (s === "library") {
      var lb = state.lib;
      if (lb.itemId) {
        lb.itemId = null;
        render();
      } else if (lb.from === "photo") {
        go("photo");
      } else if (lb.cropId) {
        lb.cropId = null;
        render();
      } else {
        go("dashboard");
      }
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
      case "goAdmin":
        state.adm = { unlocked: false };
        go("admin");
        break;
      case "admLock":
        state.adm = { unlocked: false };
        render();
        break;
      case "admCsv":
        downloadCsv();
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
        state.sugKind = null;
        state.sugAll = false;
        state.sugQuery = "";
        go("suggest");
        break;
      case "sugClear":
        state.sugQuery = "";
        render();
        break;
      case "sugAll":
        state.sugAll = true;
        render(true);
        break;
      case "pickKind":
        state.sugKind = value === "fruit" || value === "vegetable" ? value : "crop";
        render(true);
        break;
      case "pickMonth":
        state.planMonth = parseInt(value, 10);
        render(true);
        break;
      case "toggleCrop":
        toggleCrop(value);
        break;
      case "goCheckin":
        startCheckin();
        break;
      case "ciPick":
        state.ci.cropId = value;
        ciNextPhase();
        render();
        break;
      case "ciAnswer":
        ciAnswer(el.getAttribute("data-key"), value);
        break;
      case "voiceAsk":
        voiceAsk(el.getAttribute("data-table"));
        break;
      case "goPhoto":
        startPhoto();
        break;
      case "goLibrary":
        state.lib = { cropId: null, itemId: null, from: "dashboard" };
        go("library");
        break;
      case "libFromPhoto":
        state.lib = { cropId: state.ph.cropId, itemId: null, from: "photo" };
        go("library");
        break;
      case "libCrop":
        state.lib.cropId = value;
        state.lib.itemId = null;
        render();
        break;
      case "libItem":
        state.lib.itemId = value;
        render();
        window.scrollTo(0, 0);
        break;
      case "libList":
        state.lib.itemId = null;
        render();
        window.scrollTo(0, 0);
        break;
      case "phPick":
        state.ph.cropId = value;
        state.ph.phase = "photo";
        render();
        break;
      case "phAi":
        state.ph.aiError = null;
        if (KS.ai.consented()) startAi();
        else {
          state.ph.phase = "aiConsent";
          render();
        }
        break;
      case "phAiAllow":
        KS.ai.giveConsent();
        startAi();
        break;
      case "phAiDeny":
        state.ph.phase = "q";
        state.ph.step = 0;
        state.ph.answers = {};
        render();
        break;
      case "phContinue":
        state.ph.phase = "q";
        state.ph.step = 0;
        state.ph.answers = {};
        render();
        break;
      case "phAnswer":
        phAnswer(el.getAttribute("data-key"), value);
        break;
      case "phAgain":
        initPhoto();
        render();
        break;
      case "phDone":
        revokePhoto();
        go("dashboard");
        break;
      case "ciNotPlanted":
        ciToken++;
        ui.toast(T("planted_not_msg"));
        Speech.say(T("planted_not_msg"), ui.langCode());
        go("dashboard");
        break;
      case "ciGps":
        ciGps();
        break;
      case "ciSkipPlace":
        state.ci.skipWeather = true;
        ciNextPhase();
        render();
        break;
      case "ciOther":
        ciToken++;
        resetCheckin();
        render();
        break;
      case "ciDone":
        ciToken++;
        go("dashboard");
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
    if (kind === "admSet") return submitAdmSet(form);
    if (kind === "admOpen") return submitAdmOpen(form);
    if (kind === "obPh") return submitPh(form);
    if (kind === "obAcres") return submitAcres(form);
    if (kind === "obPump") return submitPump(form);
    if (kind === "rain") return submitRain(form);
    if (kind === "ciPlanted") return submitPlanted(form);
    if (kind === "ciPlace") return submitPlace(form);
  }

  function submitAdmSet(form) {
    var pin = normalize(val(form, "pin"));
    var pin2 = normalize(val(form, "pin2"));
    if (!/^\d{4}$/.test(pin)) return ui.showErr(T("adm_err_pin"));
    if (pin !== pin2) return ui.showErr(T("adm_err_match"));
    Store.adminSetPin(pin);
    state.adm = { unlocked: true };
    render();
    ui.toast(T("adm_saved"));
  }

  function submitAdmOpen(form) {
    var pin = normalize(val(form, "pin"));
    if (!/^\d{4}$/.test(pin)) return ui.showErr(T("adm_err_pin"));
    if (!Store.adminCheckPin(pin)) return ui.showErr(T("adm_err_wrong"));
    state.adm = { unlocked: true };
    render();
  }

  // gives the farmers' list to the person as a file (the phone saves it in Downloads)
  function downloadCsv() {
    if (!state.adm.unlocked) return;
    var text = "\ufeff" + Store.adminCsv(); // the mark at the start lets Excel read Marathi and Hindi names
    try {
      var blob = new Blob([text], { type: "text/csv;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "krishi-sathi-farmers-" + Store.todayISO() + ".csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 2000);
    } catch (e) {
      ui.toast(T("adm_err_dl"));
    }
  }

  function submitPlanted(form) {
    var date = val(form, "planted");
    var today = Store.todayISO();
    if (!date || !Store.isValidISODate(date)) return ui.showErr(T("err_date"));
    if (date > today) return ui.showErr(T("err_future"));
    if (KS.advice.daysBetween(date, today) > 365) return ui.showErr(T("err_planted_old"));
    Store.setPlanted(state.ci.cropId, date);
    ciNextPhase();
    render();
  }

  function submitPlace(form) {
    var place = KS.places.get(val(form, "district"));
    if (!place) return ui.showErr(T("err_loc_pick"));
    useLocation(place.lat, place.lon, place.name.en);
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
    // search box on the "what should I grow" screen: only the list is redrawn, so the keyboard stays open
    app.addEventListener("input", function (e) {
      if (!e.target || e.target.id !== "f-search" || state.screen !== "suggest") return;
      state.sugQuery = e.target.value;
      var box = document.getElementById("sugResults");
      var kinds = document.getElementById("sugKinds");
      if (!box) return;
      Speech.stop();
      box.innerHTML = KS.screens.sugResults();
      if (kinds) kinds.hidden = !!state.sugQuery.trim();
    });
    app.addEventListener("change", function (e) {
      if (e.target && e.target.id === "f-photo") onPhotoChosen(e.target);
    });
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
