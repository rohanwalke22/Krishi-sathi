/* Krishi Sathi - the AI photo check (client side).
   The photo is shrunk on the phone (this also removes the location stored inside the picture), sent once to your
   Cloudflare Worker, which asks Gemini. Nothing is saved by the app.
   SAFETY: the AI is told never to name chemicals or give doses, but the app does not trust that.
   Every line that comes back is checked here, and a line with a chemical name, a dose or spray advice is thrown away. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});
  var CONSENT_KEY = "krishiSathi.aiConsent";
  var TIMEOUT_MS = 35000;
  var MAX_SIDE = 1024;

  // chemical and product words, in English and in Marathi / Hindi
  var CHEMICAL = new RegExp(
    [
      "pesticide", "insecticide", "fungicide", "herbicide", "acaricide", "nematicide", "weedkiller", "weed killer",
      "mancozeb", "imidacloprid", "chlorpyrifos", "cypermethrin", "carbendazim", "glyphosate", "paraquat", "atrazine",
      "monocrotophos", "profenofos", "emamectin", "acephate", "deltamethrin", "fipronil", "thiamethoxam", "azoxystrobin",
      "tebuconazole", "hexaconazole", "metalaxyl", "ridomil", "confidor", "roundup", "spinosad", "lambda",
      "copper", "sulphur", "sulfur", "bordeaux", "neem", "urea", "\\bdap\\b", "\\bnpk\\b", "fertili[sz]er", "potash", "gypsum", "\\blimes?\\b",
      "कीटकनाशक", "बुरशीनाशक", "तणनाशक", "कीटनाशक", "फफूंदनाशी", "फफूँदनाशी", "खरपतवारनाशी", "कडुनिंब", "नीम", "निंबोळी", "युरिया", "गंधक", "सल्फर"
    ].join("|"),
    "i"
  );
  // "खत" / "खाद" (fertiliser) must be a whole word: it is also inside "खतरा" (danger)
  var FERT_DEV = /(^|[\s,.।;:(])(खत|खतं|खते|खतांचा|खतांची|खाद|खादें|खाद्य)(?=$|[\s,.।;:)])/;
  // amounts: "5 ml", "2 g per litre", "10 kg", "२ ग्रॅम", "५ मिली" ...
  var DOSE = /[0-9०-९]+\s*(ml|mls|millilit|litre|liter|l\b|g\b|gm|gram|kg|kilo|%|percent|ppm|tbsp|tsp|spoon|मिली|मि\.ली|ग्रॅम|ग्राम|लिटर|किलो|चमचा|चम्मच)|per\s+(litre|liter|acre|hectare|tank|pump)|\bdose\b|dosage|मात्रा|प्रति\s*(लिटर|एकर)/i;
  // telling the farmer to spray something is not allowed; "do not spray" is fine and is added by the app itself
  var SPRAY = /spray|फवारणी|फवारा|छिड़काव|छिडकाव|dust it|mix\s/i;

  function clean(s, max) {
    var t = String(s == null ? "" : s)
      .replace(/[\u0000-\u001f\u007f]/g, " ")
      .replace(/[<>]/g, "")
      .replace(/\s+/g, " ")
      .trim();
    return t.length > max ? t.slice(0, max - 1).trim() + "…" : t;
  }

  function unsafe(t, isDo) {
    return CHEMICAL.test(t) || FERT_DEV.test(t) || DOSE.test(t) || (isDo && SPRAY.test(t));
  }

  function lines(list, max, isDo) {
    var out = [];
    var dropped = 0;
    (Array.isArray(list) ? list : []).forEach(function (x) {
      if (typeof x !== "string") return;
      var t = clean(x, 300);
      if (!t) return;
      if (unsafe(t, isDo)) {
        dropped++;
        return;
      }
      if (out.length < max) out.push(t);
    });
    return { items: out, dropped: dropped };
  }

  // what came back from the Worker -> a safe result, or null if it cannot be used
  function sanitize(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    var notPlant = raw.not_plant === true;
    var unclear = raw.unclear === true;
    var problem = clean(raw.problem, 90);
    if (problem && unsafe(problem, false)) problem = "";
    var conf = ["low", "medium", "high"].indexOf(raw.confidence) !== -1 ? raw.confidence : "low";
    var urg = ["watch", "soon", "urgent"].indexOf(raw.urgency) !== -1 ? raw.urgency : "soon";
    var dos = lines(raw.do, 4, true);
    var donts = lines(raw.dont, 3, false);
    if (notPlant || unclear) {
      return { notPlant: notPlant, unclear: !notPlant && unclear, problem: "", confidence: "low", urgency: "watch", dos: [], donts: [], dropped: 0 };
    }
    if (!problem || dos.items.length === 0) return null; // nothing useful: the app falls back to the questions
    return {
      notPlant: false,
      unclear: false,
      problem: problem,
      confidence: conf,
      urgency: urg,
      dos: dos.items,
      donts: donts.items,
      dropped: dos.dropped + donts.dropped
    };
  }

  function enabled() {
    var u = KS.config && KS.config.aiUrl;
    return typeof u === "string" && /^https:\/\/[^\s]+$/.test(u);
  }

  function hasConsent() {
    try {
      return window.localStorage.getItem(CONSENT_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  var sessionConsent = false; // if the phone does not allow saving, the farmer is asked once per opening
  function giveConsent() {
    sessionConsent = true;
    try {
      window.localStorage.setItem(CONSENT_KEY, "1");
    } catch (e) {
      /* not saved: asked again next time */
    }
  }
  function consented() {
    return sessionConsent || hasConsent();
  }

  // shrink the photo (max 1024 px, JPEG). Falls back to the original if the phone cannot shrink it.
  function prepare(file) {
    return new Promise(function (resolve, reject) {
      function split(url, mime) {
        var i = url.indexOf(",");
        return { mime: mime, data: url.slice(i + 1) };
      }
      function original() {
        if (file.size > 2.5 * 1024 * 1024) return reject(new Error("toobig"));
        var fr = new FileReader();
        fr.onload = function () {
          resolve(split(String(fr.result), file.type || "image/jpeg"));
        };
        fr.onerror = function () {
          reject(new Error("read"));
        };
        fr.readAsDataURL(file);
      }
      try {
        var canvas = document.createElement("canvas");
        if (!window.URL || !URL.createObjectURL || !canvas.getContext) return original();
        var objUrl = URL.createObjectURL(file);
        var img = new Image();
        img.onload = function () {
          try {
            var w = img.naturalWidth || img.width;
            var h = img.naturalHeight || img.height;
            var s = Math.min(1, MAX_SIDE / Math.max(w, h, 1));
            canvas.width = Math.max(1, Math.round(w * s));
            canvas.height = Math.max(1, Math.round(h * s));
            var ctx = canvas.getContext("2d");
            if (!ctx) throw new Error("no canvas");
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            var out = canvas.toDataURL("image/jpeg", 0.8);
            URL.revokeObjectURL(objUrl);
            resolve(split(out, "image/jpeg"));
          } catch (e) {
            URL.revokeObjectURL(objUrl);
            original();
          }
        };
        img.onerror = function () {
          URL.revokeObjectURL(objUrl);
          original();
        };
        img.src = objUrl;
      } catch (e) {
        original();
      }
    });
  }

  // returns a Promise of { ok: true, result } or { ok: false, error: "net" | "limit" | "busy" | "toobig" | "bad" }
  function ask(opts) {
    return prepare(opts.file).then(
      function (img) {
        var ctl = typeof AbortController === "function" ? new AbortController() : null;
        var timer = setTimeout(function () {
          if (ctl) ctl.abort();
        }, TIMEOUT_MS);
        return fetch(KS.config.aiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: img.data, mime: img.mime, lang: opts.lang, crop: opts.crop || "" }),
          signal: ctl ? ctl.signal : undefined
        })
          .then(
            function (res) {
              clearTimeout(timer);
              if (res.status === 429) return { ok: false, error: "limit", code: 429 };
              if (res.status === 413) return { ok: false, error: "toobig", code: 413 };
              if (!res.ok) return { ok: false, error: "busy", code: res.status };
              return res.json().then(
                function (j) {
                  var r = j && j.ok ? sanitize(j.result) : null;
                  return r ? { ok: true, result: r } : { ok: false, error: "bad" };
                },
                function () {
                  return { ok: false, error: "bad" };
                }
              );
            },
            function (e) {
              clearTimeout(timer);
              return { ok: false, error: "net", code: e && e.name === "AbortError" ? "timeout" : "network" };
            }
          );
      },
      function (e) {
        return { ok: false, error: e && e.message === "toobig" ? "toobig" : "bad" };
      }
    );
  }

  KS.ai = {
    enabled: enabled,
    consented: consented,
    giveConsent: giveConsent,
    ask: ask,
    sanitize: sanitize,
    prepare: prepare
  };
})();
