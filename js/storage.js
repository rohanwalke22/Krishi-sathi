/* Krishi Sathi - saves everything on the phone (localStorage).
   Day 1 is local only. A real backend (Supabase) comes later. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});
  var KEY = "krishiSathi.v1";
  var memory = null; // fallback if localStorage is blocked

  function blank() {
    return { lang: null, session: null, users: {} };
  }

  function load() {
    var raw = null;
    try {
      raw = window.localStorage.getItem(KEY);
    } catch (e) {
      return memory || (memory = blank());
    }
    if (!raw) return blank();
    try {
      var data = JSON.parse(raw);
      if (!data || typeof data !== "object" || typeof data.users !== "object" || data.users === null) {
        return blank();
      }
      return data;
    } catch (e2) {
      return blank();
    }
  }

  function save(data) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      memory = data;
    }
  }

  // Simple salted hash so the PIN is not stored as plain text.
  // This is NOT strong security. It only protects against casual looking.
  function hashPin(pin, mobile) {
    var s = "ks|" + mobile + "|" + pin;
    var h1 = 5381;
    var h2 = 52711;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 = ((h1 << 5) + h1 + c) >>> 0;
      h2 = ((h2 << 5) ^ (h2 >>> 2) ^ c) >>> 0;
    }
    return h1.toString(16) + "-" + h2.toString(16);
  }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function isValidISODate(s) {
    if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var p = s.split("-");
    var y = +p[0];
    var m = +p[1];
    var d = +p[2];
    var dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  }

  function newId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  var Store = {
    todayISO: todayISO,
    isValidISODate: isValidISODate,

    getLang: function () {
      return load().lang;
    },
    setLang: function (lang) {
      var d = load();
      d.lang = lang;
      save(d);
    },

    currentUser: function () {
      var d = load();
      if (!d.session) return null;
      return d.users[d.session] || null;
    },

    register: function (info) {
      var d = load();
      if (d.users[info.mobile]) return { ok: false, error: "exists" };
      d.users[info.mobile] = {
        name: info.name,
        village: info.village || "",
        mobile: info.mobile,
        pinHash: hashPin(info.pin, info.mobile),
        createdAt: new Date().toISOString(),
        farm: null,
        rain: []
      };
      d.session = info.mobile;
      save(d);
      return { ok: true, user: d.users[info.mobile] };
    },

    login: function (mobile, pin) {
      var d = load();
      var u = d.users[mobile];
      if (!u || u.pinHash !== hashPin(pin, mobile)) return { ok: false, error: "login" };
      d.session = mobile;
      save(d);
      return { ok: true, user: u };
    },

    /* ---- admin (this phone only) ---- */
    adminHasPin: function () {
      return !!load().adminPinHash;
    },
    adminSetPin: function (pin) {
      var d = load();
      d.adminPinHash = hashPin(pin, "admin");
      save(d);
    },
    adminCheckPin: function (pin) {
      var h = load().adminPinHash;
      return !!h && h === hashPin(pin, "admin");
    },
    // one row per farmer registered on this phone
    adminRows: function () {
      var d = load();
      var STR = (KS.i18n && KS.i18n.STR) || {};
      return Object.keys(d.users || {})
        .map(function (m) {
          var u = d.users[m];
          var f = u.farm || {};
          var plants = (f.selected || []).map(function (s) {
            var c = KS.crops && KS.crops.get(s.id);
            return c && STR[c.nameKey] ? STR[c.nameKey].en : s.id;
          });
          return {
            mobile: u.mobile || m,
            name: u.name || "",
            village: u.village || "",
            registered: String(u.createdAt || "").slice(0, 10),
            district: f.location && f.location.name ? f.location.name : "",
            acres: f.acres == null ? "" : f.acres,
            water: f.source || "",
            plants: plants,
            checkins: Array.isArray(u.checkins) ? u.checkins.length : 0,
            photochecks: Array.isArray(u.photochecks) ? u.photochecks.length : 0,
            rain: Array.isArray(u.rain) ? u.rain.length : 0
          };
        })
        .sort(function (a, b) {
          return a.registered < b.registered ? 1 : a.registered > b.registered ? -1 : 0;
        });
    },
    adminCsv: function () {
      // a cell that starts with = + - @ could run as a formula in Excel, so it gets a leading apostrophe
      function cell(v) {
        var t = String(v == null ? "" : v);
        if (/^[=+\-@\t\r]/.test(t)) t = "'" + t;
        return '"' + t.replace(/"/g, '""') + '"';
      }
      var head = ["mobile", "name", "village", "registered", "district", "acres", "water_source", "plants", "weekly_checkins", "photo_checks", "rain_entries"];
      var lines = [head.map(cell).join(",")];
      Store.adminRows().forEach(function (r) {
        lines.push([r.mobile, r.name, r.village, r.registered, r.district, r.acres, r.water, r.plants.join("; "), r.checkins, r.photochecks, r.rain].map(cell).join(","));
      });
      return lines.join("\r\n") + "\r\n";
    },

    logout: function () {
      var d = load();
      d.session = null;
      save(d);
    },

    saveFarm: function (farm) {
      var d = load();
      if (!d.session || !d.users[d.session]) return false;
      d.users[d.session].farm = farm;
      save(d);
      return true;
    },

    // the 1 or 2 plants the farmer has chosen: [{ id, sowMonth }]
    setSelected: function (list) {
      var d = load();
      if (!d.session || !d.users[d.session] || !d.users[d.session].farm) return false;
      var farm = d.users[d.session].farm;
      var memory = farm.memory || {};
      // a plant that is taken off the list keeps its planting day, so choosing it again asks nothing twice
      (farm.selected || []).forEach(function (old) {
        var still = list.some(function (n) {
          return n.id === old.id;
        });
        if (!still && old.plantedOn) memory[old.id] = old.plantedOn;
      });
      list.forEach(function (n) {
        if (!n.plantedOn && memory[n.id]) n.plantedOn = memory[n.id];
        if (n.plantedOn) delete memory[n.id];
      });
      farm.memory = memory;
      farm.selected = list;
      save(d);
      return true;
    },

    // the day the farmer planted one of the chosen plants
    setPlanted: function (id, date) {
      var d = load();
      if (!d.session || !d.users[d.session] || !d.users[d.session].farm) return false;
      var hit = false;
      (d.users[d.session].farm.selected || []).forEach(function (s) {
        if (s.id === id) {
          s.plantedOn = date;
          hit = true;
        }
      });
      if (hit) save(d);
      return hit;
    },

    // where the farm is, for the weather forecast: { lat, lon, label }
    setLocation: function (loc) {
      var d = load();
      if (!d.session || !d.users[d.session] || !d.users[d.session].farm) return false;
      d.users[d.session].farm.location = loc;
      save(d);
      return true;
    },

    addCheckin: function (entry) {
      var d = load();
      if (!d.session || !d.users[d.session]) return null;
      var u = d.users[d.session];
      if (!Array.isArray(u.checkins)) u.checkins = [];
      var rec = {
        id: newId(),
        date: entry.date,
        cropId: entry.cropId,
        action: entry.action,
        answers: entry.answers
      };
      u.checkins.push(rec);
      save(d);
      return rec;
    },

    // a photo check: only the farmer's answers are saved, never the photo itself
    addPhotoCheck: function (entry) {
      var d = load();
      if (!d.session || !d.users[d.session]) return null;
      var u = d.users[d.session];
      if (!Array.isArray(u.photochecks)) u.photochecks = [];
      var rec = {
        id: newId(),
        date: entry.date,
        cropId: entry.cropId || null,
        what: entry.what,
        detail: entry.detail,
        spread: entry.spread,
        urgency: entry.urgency
      };
      if (entry.ai) rec.ai = true; // detail then holds the AI's short problem name
      u.photochecks.push(rec);
      save(d);
      return rec;
    },

    // newest first
    photoChecksSorted: function () {
      var u = Store.currentUser();
      if (!u || !Array.isArray(u.photochecks)) return [];
      return u.photochecks.slice().sort(function (a, b) {
        if (a.date === b.date) return a.id < b.id ? 1 : -1;
        return a.date < b.date ? 1 : -1;
      });
    },

    // newest first
    checkinsSorted: function () {
      var u = Store.currentUser();
      if (!u || !Array.isArray(u.checkins)) return [];
      return u.checkins.slice().sort(function (a, b) {
        if (a.date === b.date) return a.id < b.id ? 1 : -1;
        return a.date < b.date ? 1 : -1;
      });
    },

    // date of the latest check-in for one plant, or null
    lastCheckinDate: function (cropId) {
      var all = Store.checkinsSorted();
      for (var i = 0; i < all.length; i++) {
        if (all[i].cropId === cropId) return all[i].date;
      }
      return null;
    },

    // rain the farmer recorded in the last n days, today included
    rainLastDays: function (n, todayISO) {
      var u = Store.currentUser();
      if (!u) return 0;
      var t = todayISO.split("-");
      var from = new Date(Date.UTC(+t[0], +t[1] - 1, +t[2] - (n - 1))).toISOString().slice(0, 10);
      var total = 0;
      u.rain.forEach(function (r) {
        if (r.date >= from && r.date <= todayISO) total += r.mm;
      });
      return Math.round(total * 10) / 10;
    },

    // every year that has a rain entry or a check-in, newest first
    allYears: function () {
      var seen = {};
      var years = [];
      Store.rainSorted()
        .map(function (r) {
          return r.date;
        })
        .concat(
          Store.checkinsSorted().map(function (c) {
            return c.date;
          })
        )
        .concat(
          Store.photoChecksSorted().map(function (c) {
            return c.date;
          })
        )
        .forEach(function (date) {
          var y = date.slice(0, 4);
          if (!seen[y]) {
            seen[y] = true;
            years.push(y);
          }
        });
      years.sort(function (a, b) {
        return a < b ? 1 : -1;
      });
      return years;
    },

    addRain: function (date, mm) {
      var d = load();
      if (!d.session || !d.users[d.session]) return null;
      var entry = { id: newId(), date: date, mm: mm };
      d.users[d.session].rain.push(entry);
      save(d);
      return entry;
    },

    deleteRain: function (id) {
      var d = load();
      if (!d.session || !d.users[d.session]) return false;
      var u = d.users[d.session];
      var before = u.rain.length;
      u.rain = u.rain.filter(function (r) {
        return r.id !== id;
      });
      save(d);
      return u.rain.length < before;
    },

    // newest first
    rainSorted: function () {
      var u = Store.currentUser();
      if (!u) return [];
      return u.rain.slice().sort(function (a, b) {
        if (a.date === b.date) return a.id < b.id ? 1 : -1;
        return a.date < b.date ? 1 : -1;
      });
    },

    rainYears: function () {
      var seen = {};
      var years = [];
      Store.rainSorted().forEach(function (r) {
        var y = r.date.slice(0, 4);
        if (!seen[y]) {
          seen[y] = true;
          years.push(y);
        }
      });
      return years; // newest first
    },

    // totals for one year: { total, days, months:[12 numbers] }
    rainSummary: function (year) {
      var months = [];
      for (var i = 0; i < 12; i++) months.push(0);
      var total = 0;
      var daySet = {};
      Store.rainSorted().forEach(function (r) {
        if (r.date.slice(0, 4) !== String(year)) return;
        var m = parseInt(r.date.slice(5, 7), 10) - 1;
        months[m] += r.mm;
        total += r.mm;
        daySet[r.date] = true;
      });
      for (var j = 0; j < 12; j++) months[j] = Math.round(months[j] * 10) / 10;
      return {
        total: Math.round(total * 10) / 10,
        days: Object.keys(daySet).length,
        months: months
      };
    }
  };

  KS.Store = Store;
})();
