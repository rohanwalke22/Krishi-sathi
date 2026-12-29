/* Krishi Sathi - small helpers that build the HTML pieces.
   Every line of text gets its own speaker button. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});

  var state = {
    lang: null,
    screen: "welcome",
    langFrom: null,
    ob: { step: 0, a: {} },
    pendingDelete: null,
    histYear: null,
    planMonth: null,
    ci: { phase: "pick", cropId: null, q: 0, answers: {}, status: "idle", advice: null, locStatus: null, skipWeather: false },
    ph: { phase: "photo", cropId: null, photoUrl: null, step: 0, answers: {}, result: null },
    voice: { status: "idle", fails: 0 },
    adm: { unlocked: false },
    lib: { cropId: null, itemId: null, from: null },
    flash: null
  };

  var SPEAKER_SVG =
    '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">' +
    '<path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3z"/>' +
    '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12"/>' +
    "</svg>";

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function lang() {
    return state.lang || "en";
  }

  function langCode() {
    return KS.i18n.LANGS[lang()].code;
  }

  function T(key, params) {
    return KS.i18n.t(lang(), key, params);
  }

  function speakBtn(text, code) {
    return (
      '<button type="button" class="speak" data-say="' +
      esc(text) +
      '" data-lang="' +
      esc(code || langCode()) +
      '" aria-label="' +
      esc(T("listen")) +
      '">' +
      SPEAKER_SVG +
      "</button>"
    );
  }

  // one line of text + its speaker button
  function line(text, cls, code) {
    cls = cls || "";
    var role = /^h[123]$/.test(cls) ? ' role="heading" aria-level="' + cls.charAt(1) + '"' : "";
    return (
      '<div class="line ' + cls + '"><p' + role + ">" + esc(text) + "</p>" + speakBtn(text, code) + "</div>"
    );
  }

  // a big tappable choice with a speaker button next to it
  // attrs is an object like { action: "obPick", key: "soil", val: "black" }
  function optRow(text, attrs, selected, extraCls) {
    var a = "";
    Object.keys(attrs).forEach(function (k) {
      a += " data-" + k + '="' + esc(attrs[k]) + '"';
    });
    return (
      '<div class="optrow"><button type="button" class="opt ' +
      (selected ? "sel " : "") +
      (extraCls || "") +
      '"' +
      a +
      ">" +
      esc(text) +
      "</button>" +
      speakBtn(text) +
      "</div>"
    );
  }

  // a labelled input with a speaker button on the label
  function field(id, labelText, inputHtml, hintText) {
    return (
      '<div class="field"><div class="line"><label for="' +
      esc(id) +
      '">' +
      esc(labelText) +
      "</label>" +
      speakBtn(labelText) +
      "</div>" +
      inputHtml +
      (hintText ? '<div class="line hint"><p>' + esc(hintText) + "</p>" + speakBtn(hintText) + "</div>" : "") +
      "</div>"
    );
  }

  function btn(text, action, cls, extra) {
    return (
      '<button type="button" class="btn ' +
      (cls || "") +
      '" data-action="' +
      esc(action) +
      '"' +
      (extra || "") +
      ">" +
      esc(text) +
      "</button>"
    );
  }

  function submitBtn(text, cls) {
    return '<button type="submit" class="btn ' + (cls || "primary") + '">' + esc(text) + "</button>";
  }

  function errBox() {
    return '<div id="err" class="err" role="alert" hidden></div>';
  }

  function showErr(text) {
    var box = document.getElementById("err");
    if (!box) return;
    box.innerHTML = '<p>' + esc(text) + "</p>" + speakBtn(text);
    box.hidden = false;
    KS.Speech.say(text, langCode());
  }

  function clearErr() {
    var box = document.getElementById("err");
    if (box) {
      box.hidden = true;
      box.innerHTML = "";
    }
  }

  var toastTimer = null;
  function toast(text) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2800);
  }

  KS.ui = {
    state: state,
    esc: esc,
    lang: lang,
    langCode: langCode,
    T: T,
    speakBtn: speakBtn,
    line: line,
    optRow: optRow,
    field: field,
    btn: btn,
    submitBtn: submitBtn,
    errBox: errBox,
    showErr: showErr,
    clearErr: clearErr,
    toast: toast
  };
})();
