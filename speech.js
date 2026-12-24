/* Krishi Sathi - reads lines aloud with the phone's own voice.
   Marathi falls back to a Hindi voice if the phone has no Marathi voice. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});
  var voices = [];

  function supported() {
    return typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance !== "undefined";
  }

  function refreshVoices() {
    if (!supported()) return;
    try {
      voices = window.speechSynthesis.getVoices() || [];
    } catch (e) {
      voices = [];
    }
  }

  function norm(l) {
    return String(l || "").replace("_", "-").toLowerCase();
  }

  function pickVoice(code) {
    var want = norm(code);
    var prefix = want.slice(0, 2);
    var i;
    for (i = 0; i < voices.length; i++) {
      if (norm(voices[i].lang) === want) return voices[i];
    }
    for (i = 0; i < voices.length; i++) {
      if (norm(voices[i].lang).indexOf(prefix) === 0) return voices[i];
    }
    if (prefix === "mr") {
      for (i = 0; i < voices.length; i++) {
        if (norm(voices[i].lang).indexOf("hi") === 0) return voices[i];
      }
    }
    return null;
  }

  var Speech = {
    supported: supported,

    // returns true if speaking started, false if voice is not available
    say: function (text, code) {
      if (!supported() || !text) return false;
      try {
        refreshVoices();
        window.speechSynthesis.cancel();
        var u = new window.SpeechSynthesisUtterance(String(text));
        var v = pickVoice(code);
        if (v) {
          u.voice = v;
          u.lang = v.lang;
        } else {
          u.lang = code;
        }
        u.rate = 0.9;
        window.speechSynthesis.speak(u);
        return true;
      } catch (e) {
        return false;
      }
    },

    stop: function () {
      if (!supported()) return;
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        /* nothing to stop */
      }
    }
  };

  if (supported()) {
    refreshVoices();
    try {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    } catch (e) {
      /* some browsers do not allow this */
    }
  }

  KS.Speech = Speech;
})();
