/* Krishi Sathi - lets the farmer SPEAK an answer (browser speech recognition).
   Works in Chrome on Android. Where the phone cannot do it, the mic button is simply not shown
   and the farmer taps the answers instead.

   How an answer is understood:
   - the words below are what a farmer may say, in Marathi, Hindi and English
   - Latin spellings of Marathi/Hindi words are included, because some phones write them in English letters
   - if two different answers match equally, or the farmer says "not ...", the app does NOT guess:
     it says "I did not understand, please say it again"
   NOTE for review: the Marathi and Hindi words were written by Claude. Please have a farmer or a
   native speaker add the words they really say. Add them here, in one place. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});

  // allowNeg: true means "no" is a real answer (so "not" does not make the answer unclear)
  var TABLES = {
    /* ---- weekly check-in ---- */
    moisture: {
      dry: {
        en: ["dry", "dusty", "dust", "crumbles", "hard"],
        mr: ["कोरडी", "कोरडे", "कोरडा", "कोरडं", "सुकली", "सुकलेली", "धूळ"],
        hi: ["सूखी", "सूखा", "सूखे", "सुखी", "सुखा", "धूल", "सूख गई"],
        rom: ["koradi", "korde", "korda", "sukhi", "sukha", "sookhi", "sookha"]
      },
      ok: {
        en: ["ok", "okay", "fine", "moist", "damp", "slightly moist", "normal", "sticks", "sticky"],
        mr: ["ओलसर", "ठीक", "मध्यम", "थोडी ओली", "थोडे ओले"],
        hi: ["नम", "ठीक", "मध्यम", "थोड़ी गीली", "थोड़ा गीला", "थोड़ी नम"],
        rom: ["olsar", "theek", "thik"]
      },
      wet: {
        en: ["wet", "muddy", "mud", "soaked", "soggy", "waterlogged"],
        mr: ["ओली", "ओले", "ओला", "चिखल", "भिजलेली", "पाणी साचले"],
        hi: ["गीली", "गीला", "गीले", "कीचड़", "भीगी", "पानी भरा"],
        rom: ["oli", "geeli", "gili", "chikhal", "keechad"]
      }
    },
    leaves: {
      green: {
        en: ["green", "fresh", "healthy", "good", "fine"],
        mr: ["हिरवी", "हिरवे", "हिरवा", "ताजी", "ताजे", "चांगली", "चांगले"],
        hi: ["हरे", "हरी", "हरा", "ताज़े", "ताजे", "अच्छे", "अच्छी", "ठीक"],
        rom: ["hirvi", "hare", "hari"]
      },
      yellow: {
        en: ["yellow", "yellowing", "turning yellow"],
        mr: ["पिवळी", "पिवळे", "पिवळा", "पिवळ"],
        hi: ["पीले", "पीली", "पीला", "पीला पड़"],
        rom: ["pivli", "pivle", "peele", "peeli"]
      },
      droop: {
        en: ["drooping", "droop", "curling", "curl", "curled", "wilting", "wilted", "bending"],
        mr: ["लोंबकळत", "गुंडाळत", "कोमेजले", "कोमेजलेली", "वाकडी"],
        hi: ["मुरझा", "मुरझाए", "मुरझाई", "मुड़", "मुड़ रहे"],
        rom: ["murjha", "murjhaye"]
      },
      spots: {
        en: ["spots", "spot", "holes", "hole", "marks", "patches", "spotted"],
        mr: ["डाग", "छिद्र", "छिद्रे", "ठिपके", "ठिपका"],
        hi: ["धब्बे", "धब्बा", "छेद", "दाग"],
        rom: ["daag", "dhabbe", "chhed", "chidre"]
      }
    },
    weeds: {
      allowNeg: true,
      few: {
        en: ["few", "very few", "little", "clean", "none", "no weeds", "not many"],
        mr: ["कमी", "फार कमी", "थोडे", "तण नाही", "नाहीत"],
        hi: ["कम", "बहुत कम", "थोड़े", "खरपतवार नहीं", "नहीं हैं"],
        rom: ["kami", "kam", "thode"]
      },
      many: {
        en: ["many", "lot", "lots", "a lot", "cover", "covered", "full", "plenty", "thick"],
        mr: ["खूप", "भरपूर", "जास्त", "झाकली", "झाकले"],
        hi: ["बहुत", "ज्यादा", "ज़्यादा", "भरे", "ढक", "ढकी"],
        rom: ["khup", "bahut", "jyada", "zyada"]
      }
    },
    pests: {
      allowNeg: true,
      yes: {
        en: ["yes", "yeah", "yep", "there are", "i see", "seen", "present"],
        mr: ["हो", "होय", "दिसतात"],
        hi: ["हाँ", "हां", "जी हाँ", "दिखते", "दिखाई देते"],
        rom: ["ho", "hoy", "haan", "ha"]
      },
      no: {
        en: ["no", "nope", "none", "not seen", "no insects"],
        mr: ["नाही", "नाहीत", "नको"],
        hi: ["नहीं", "नही", "ना"],
        rom: ["nahi", "nahin", "nai"]
      }
    },
    watered: {
      today: {
        en: ["today", "yesterday", "just now"],
        mr: ["आज", "काल"],
        hi: ["आज", "कल"],
        rom: ["aaj", "kal"]
      },
      few: {
        en: ["2 days", "3 days", "two days", "three days", "2 to 3", "two to three"],
        mr: ["दोन दिवस", "तीन दिवस", "दोन", "तीन"],
        hi: ["दो दिन", "तीन दिन", "दो", "तीन"],
        rom: ["don divas", "teen divas", "do din", "teen din"]
      },
      week: {
        en: ["4 days", "5 days", "6 days", "7 days", "four days", "five days", "six days", "seven days", "4 to 7", "four to seven"],
        mr: ["चार दिवस", "पाच दिवस", "सहा दिवस", "सात दिवस", "चार", "पाच", "सहा", "सात"],
        hi: ["चार दिन", "पाँच दिन", "छह दिन", "सात दिन", "चार", "पाँच", "छह", "सात"],
        rom: ["char din", "paach din", "saat din"]
      },
      more: {
        en: ["more than a week", "over a week", "two weeks", "long time", "month", "10 days", "ten days", "15 days"],
        mr: ["आठवड्यापेक्षा जास्त", "खूप दिवस", "महिना", "दोन आठवडे"],
        hi: ["हफ्ते से ज्यादा", "हफ़्ते से ज़्यादा", "बहुत दिन", "महीना", "दो हफ्ते"],
        rom: ["hafte se zyada", "khup divas"]
      }
    },

    /* ---- photo check ---- */
    photo_what: {
      leaf: {
        en: ["leaf", "leaves", "plant leaf"],
        mr: ["पान", "पाने", "पानाचा", "पानाचे"],
        hi: ["पत्ता", "पत्ते", "पत्ती", "पत्तों"],
        rom: ["paan", "pane", "patta", "patte"]
      },
      bug: {
        en: ["insect", "insects", "bug", "bugs", "worm", "caterpillar", "eaten", "pest", "pests"],
        mr: ["किडा", "किडे", "कीड", "अळी", "अळ्या", "खाल्लेला"],
        hi: ["कीड़ा", "कीड़े", "कीट", "इल्ली", "सुंडी", "खाया"],
        rom: ["kida", "kide", "keeda", "alee", "ali"]
      },
      weed: {
        en: ["weed", "weeds", "grass"],
        mr: ["तण", "गवत"],
        hi: ["खरपतवार", "घास", "निराई"],
        rom: ["tan", "ghas", "kharpatwar"]
      },
      fruit: {
        en: ["fruit", "fruits", "flower", "flowers", "pod", "boll", "bulb", "onion"],
        mr: ["फळ", "फळे", "फूल", "फुले", "शेंग", "बोंड", "कांदा"],
        hi: ["फल", "फूल", "फली", "टिंडा", "प्याज"],
        rom: ["phal", "phool", "fal", "fula"]
      }
    },
    photo_leaf: {
      spots: {
        en: ["spots", "spot", "patches", "patch", "brown", "black spots"],
        mr: ["डाग", "चट्टे", "ठिपके"],
        hi: ["धब्बे", "धब्बा", "चकत्ते", "दाग"],
        rom: ["daag", "dhabbe"]
      },
      yellow: {
        en: ["yellow", "yellowing", "turning yellow"],
        mr: ["पिवळे", "पिवळी", "पिवळा"],
        hi: ["पीला", "पीले", "पीली"],
        rom: ["pivle", "peela", "peele"]
      },
      curl: {
        en: ["curl", "curling", "curled", "twisted", "wrinkled"],
        mr: ["गुंडाळलेले", "गुंडाळलेली", "वाकडे", "वाकडी"],
        hi: ["मुड़ा", "मुड़े", "टेढ़ा", "टेढ़े", "सिकुड़"],
        rom: ["murda", "tedha"]
      },
      powder: {
        en: ["powder", "powdery", "white", "mould", "mold"],
        mr: ["पावडर", "पांढरी", "पांढरे", "बुरशी"],
        hi: ["पाउडर", "सफेद", "सफ़ेद", "फफूंद"],
        rom: ["powder", "safed", "pandhri"]
      },
      holes: {
        en: ["hole", "holes", "eaten", "chewed", "eaten edges"],
        mr: ["छिद्रे", "छिद्र", "खाल्लेल्या", "खाल्लेली"],
        hi: ["छेद", "खाए", "खाया", "कटे"],
        rom: ["chhed", "chidre"]
      },
      dry: {
        en: ["dry", "dried", "burnt", "burn", "scorched", "edges", "dry edges"],
        mr: ["सुकलेल्या", "सुकलेले", "जळलेल्या", "जळलेले", "कडा"],
        hi: ["सूखे", "सूखा", "जले", "जला", "किनारे"],
        rom: ["sukhe", "jale"]
      }
    },
    photo_bug: {
      allowNeg: true,
      seen: {
        en: ["see", "seen", "insects", "insect", "visible", "crawling", "caterpillars", "worms"],
        mr: ["दिसतात", "दिसते", "किडे", "अळ्या"],
        hi: ["दिखते", "दिखता", "कीड़े", "इल्लियाँ", "इल्लियां"],
        rom: ["disatat", "dikhte"]
      },
      eaten: {
        en: ["eaten", "chewed", "no insect", "cannot see", "can't see", "holes"],
        mr: ["खाल्लेली", "खाल्लेले", "किडा दिसत नाही"],
        hi: ["खाए", "खाई", "कीड़ा नहीं दिखता"],
        rom: ["khalleli", "khaye"]
      },
      sticky: {
        en: ["sticky", "black", "sooty", "coating", "honeydew", "ants"],
        mr: ["चिकट", "काळा", "काळे", "थर", "मुंग्या"],
        hi: ["चिपचिपी", "चिपचिपा", "काली", "काला", "परत", "चींटियाँ", "चीटियां"],
        rom: ["chikat", "chipchipi"]
      }
    },
    photo_weed: {
      allowNeg: true,
      broad: {
        en: ["broad", "wide", "big leaves", "broad leaves"],
        mr: ["रुंद", "मोठी पाने"],
        hi: ["चौड़े", "चौड़ा", "बड़े पत्ते"],
        rom: ["rund", "chaude"]
      },
      grass: {
        en: ["grass", "thin", "grass like", "narrow"],
        mr: ["गवत", "बारीक", "गवतासारखे"],
        hi: ["घास", "पतला", "पतले", "घास जैसा"],
        rom: ["gavat", "ghas"]
      },
      climb: {
        en: ["climb", "climbs", "climbing", "creeper", "vine"],
        mr: ["वेल", "चढणारी", "चढते"],
        hi: ["बेल", "चढ़ने", "चढ़ती"],
        rom: ["vel", "bel"]
      },
      unknown: {
        en: ["don't know", "do not know", "not sure", "unknown", "no idea"],
        mr: ["माहीत नाही", "माहित नाही", "माहिती नाही"],
        hi: ["नहीं पता", "पता नहीं", "मालूम नहीं"],
        rom: ["mahit nahi", "pata nahi"]
      }
    },
    photo_fruit: {
      crack: {
        en: ["crack", "cracks", "cracking", "cracked", "split", "splitting"],
        mr: ["तडे", "तडकले", "तडकलेली", "फुटले"],
        hi: ["फटना", "फटे", "फट", "फटा"],
        rom: ["tade", "phate"]
      },
      spots: {
        en: ["spots", "spot", "marks", "skin", "spotted"],
        mr: ["डाग", "ठिपके", "साल"],
        hi: ["धब्बे", "धब्बा", "छिलके", "दाग"],
        rom: ["daag", "dhabbe"]
      },
      rot: {
        en: ["rot", "rotting", "rotten", "rots"],
        mr: ["सडणे", "सडले", "सडलेले", "सडत"],
        hi: ["सड़ना", "सड़", "सड़े", "सड़ा"],
        rom: ["sad", "sadne"]
      },
      drop: {
        en: ["drop", "dropping", "falling", "fall", "falls", "fallen"],
        mr: ["गळत", "गळतात", "गळणे", "पडत"],
        hi: ["गिर", "गिरना", "गिर रहे", "झड़"],
        rom: ["galat", "gir"]
      }
    },
    photo_spread: {
      few: {
        en: ["few", "a few", "one", "two", "three", "little", "small", "corner", "patch"],
        mr: ["थोड्या", "थोडी", "थोडे", "काही", "कमी"],
        hi: ["थोड़े", "थोड़ी", "कुछ", "कम"],
        rom: ["thodya", "thode", "kuch"]
      },
      half: {
        en: ["half", "about half", "many", "middle"],
        mr: ["निम्मे", "निम्मी", "अर्धे", "अर्धा", "बरीच"],
        hi: ["आधे", "आधा", "काफ़ी", "काफी"],
        rom: ["nimme", "aadhe", "adhe"]
      },
      most: {
        en: ["most", "all", "whole", "entire", "everywhere", "whole field", "spreading"],
        mr: ["बहुतेक", "सगळे", "सर्व", "संपूर्ण", "सगळीकडे"],
        hi: ["ज्यादातर", "ज़्यादातर", "सभी", "सारे", "पूरे", "हर जगह"],
        rom: ["sagle", "sab", "saare"]
      }
    }
  };

  var NEGATIONS = ["not", "no", "dont", "don't", "isnt", "isn't", "never", "नाही", "नाहीत", "नको", "नहीं", "नही", "मत", "ना"];

  /* ---------- normalising ---------- */
  // lower case, no punctuation, and the Devanagari dots (nukta, chandrabindu, anusvara) removed,
  // so "हाँ" / "हां" and "ज़्यादा" / "ज्यादा" are the same word
  function normalize(s) {
    var t = String(s || "").toLowerCase();
    try {
      t = t.normalize("NFC");
    } catch (e) {
      /* very old browsers: keep as it is */
    }
    t = t.replace(/[\u093C\u0901\u0902]/g, "");
    t = t.replace(/[.,!?;:"“”()\u0964\u0965]/g, " ");
    t = t.replace(/[’‘]/g, "'");
    t = t.replace(/\s+/g, " ").replace(/^ | $/g, "");
    return t;
  }

  function tokens(s) {
    var n = normalize(s);
    return n ? n.split(" ") : [];
  }

  // where does the keyword (one or more words) appear in the spoken tokens? returns a list of [start, end)
  // a spoken word may be a little longer than the keyword (endings: Marathi/Hindi "कोरडी", English "yellowish"),
  // but only if the keyword has 3+ letters, and English endings are at most 2 letters
  function sameWord(spokenWord, kw) {
    if (spokenWord === kw) return true;
    if (kw.length < 3 || spokenWord.indexOf(kw) !== 0) return false;
    if (/^[a-z0-9']+$/.test(kw)) return spokenWord.length <= kw.length + 2;
    return true;
  }

  function findSpans(spoken, kwTokens) {
    var spans = [];
    for (var i = 0; i + kwTokens.length <= spoken.length; i++) {
      var all = true;
      for (var j = 0; j < kwTokens.length; j++) {
        if (!sameWord(spoken[i + j], kwTokens[j])) {
          all = false;
          break;
        }
      }
      if (all) spans.push([i, i + kwTokens.length]);
    }
    return spans;
  }

  // prepared (normalised) keywords per table, built once
  var PREPARED = {};
  function prepared(tableId) {
    if (PREPARED[tableId]) return PREPARED[tableId];
    var table = TABLES[tableId];
    var out = {};
    if (!table) return out;
    Object.keys(table).forEach(function (val) {
      if (val === "allowNeg") return;
      var list = [];
      ["en", "mr", "hi", "rom"].forEach(function (l) {
        (table[val][l] || []).forEach(function (w) {
          var tk = tokens(w);
          if (tk.length) list.push({ tk: tk, len: tk.join(" ").length });
        });
      });
      out[val] = list;
    });
    PREPARED[tableId] = out;
    return out;
  }

  // one spoken sentence -> an answer value, or null if unclear
  function matchOne(tableId, text) {
    var table = TABLES[tableId];
    if (!table) return null;
    var spoken = tokens(text);
    if (spoken.length === 0) return null;

    if (!table.allowNeg) {
      for (var n = 0; n < spoken.length; n++) {
        if (NEGATIONS.indexOf(spoken[n]) !== -1) return null; // "not wet" must not become "wet"
      }
    }

    var prep = prepared(tableId);
    var found = []; // every place a keyword was heard: { val, start, end, len }
    Object.keys(prep).forEach(function (val) {
      prep[val].forEach(function (kw) {
        findSpans(spoken, kw.tk).forEach(function (sp) {
          found.push({ val: val, start: sp[0], end: sp[1], len: kw.len });
        });
      });
    });
    // a longer phrase wins over a shorter one it contains ("बहुत कम" over "बहुत", "no insect" over "insect")
    var kept = found.filter(function (a) {
      return !found.some(function (b) {
        if (b.val === a.val || b.start > a.start || b.end < a.end) return false;
        var aw = a.end - a.start;
        var bw = b.end - b.start;
        return bw > aw || (bw === aw && b.len > a.len);
      });
    });
    var vals = {};
    kept.forEach(function (k) {
      vals[k.val] = 1;
    });
    var list = Object.keys(vals);
    return list.length === 1 ? list[0] : null; // two different answers: do not guess
  }

  // the phone may give 2 or 3 guesses of what was said; the first clear one wins
  function match(tableId, texts) {
    var list = Array.isArray(texts) ? texts : [texts];
    for (var i = 0; i < list.length; i++) {
      var v = matchOne(tableId, list[i]);
      if (v) return v;
    }
    return null;
  }

  /* ---------- the microphone ---------- */
  var current = null;

  function ctor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  function supported() {
    return !!ctor();
  }

  function stop() {
    if (!current) return;
    var c = current;
    current = null;
    c.done = true; // stay silent: nobody is waiting for this one any more
    try {
      c.rec.abort();
    } catch (e) {
      /* already stopped */
    }
  }

  // opts: { lang: "mr-IN", onResult(textsArray), onError(kind) }
  // kind: "unsupported" | "denied" | "nospeech" | "nomic" | "network" | "error"
  function listen(opts) {
    var SR = ctor();
    if (!SR) {
      opts.onError("unsupported");
      return;
    }
    stop();
    var c = { rec: null, done: false };
    function finish() {
      if (c.done) return false;
      c.done = true;
      if (current === c) current = null;
      return true;
    }
    var rec;
    try {
      rec = new SR();
      rec.lang = opts.lang;
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      rec.continuous = false;
    } catch (e) {
      opts.onError("error");
      return;
    }
    c.rec = rec;
    rec.onresult = function (ev) {
      if (!finish()) return;
      var texts = [];
      try {
        var res = ev.results[ev.resultIndex || 0] || ev.results[0];
        for (var i = 0; i < res.length; i++) texts.push(res[i].transcript);
      } catch (e2) {
        /* no text */
      }
      opts.onResult(texts);
    };
    rec.onerror = function (ev) {
      if (!finish()) return;
      var e = ev && ev.error;
      var kind = "error";
      if (e === "not-allowed" || e === "service-not-allowed") kind = "denied";
      else if (e === "no-speech" || e === "aborted") kind = "nospeech";
      else if (e === "audio-capture") kind = "nomic";
      else if (e === "network") kind = "network";
      opts.onError(kind);
    };
    rec.onend = function () {
      if (finish()) opts.onError("nospeech"); // it ended and the farmer said nothing
    };
    current = c;
    try {
      rec.start();
    } catch (e3) {
      if (finish()) opts.onError("error");
    }
  }

  KS.voice = {
    supported: supported,
    listen: listen,
    stop: stop,
    match: match,
    matchOne: matchOne,
    normalize: normalize,
    TABLES: TABLES
  };
})();
