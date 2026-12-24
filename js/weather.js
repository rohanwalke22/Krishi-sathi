/* Krishi Sathi - 4-day weather forecast (rain in mm and hottest temperature) from Open-Meteo.
   Free for non-commercial use, no key needed. Weather data by Open-Meteo.com.
   If the phone is offline or the call fails, the app still works: it uses a saved forecast
   (up to 2 days old) or gives advice without weather. */
(function () {
  "use strict";

  var KS = (window.KS = window.KS || {});

  var CACHE_KEY = "krishiSathi.wx";
  var FRESH_MS = 3 * 60 * 60 * 1000;
  var TIMEOUT_MS = 7000;

  function readCache() {
    try {
      var raw = window.localStorage.getItem(CACHE_KEY);
      var o = raw ? JSON.parse(raw) : {};
      return o && typeof o === "object" ? o : {};
    } catch (e) {
      return {};
    }
  }

  function writeCache(o) {
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(o));
    } catch (e) {
      /* the app works without a cache */
    }
  }

  function keyFor(lat, lon) {
    return Number(lat).toFixed(2) + "," + Number(lon).toFixed(2);
  }

  function round1(x) {
    return Math.round(x * 10) / 10;
  }

  // turns the Open-Meteo answer into [{ date, rain, tmax }] or null if it looks wrong
  function parse(json) {
    if (!json || !json.daily) return null;
    var t = json.daily.time;
    var p = json.daily.precipitation_sum;
    var x = json.daily.temperature_2m_max;
    if (!Array.isArray(t) || t.length < 1 || !Array.isArray(p) || p.length !== t.length) return null;
    var days = [];
    for (var i = 0; i < t.length; i++) {
      if (typeof t[i] !== "string" || !/^\d{4}-\d{2}-\d{2}/.test(t[i])) return null;
      var rain = Number(p[i]);
      var tmax = Array.isArray(x) && x[i] !== null && x[i] !== undefined ? Number(x[i]) : NaN;
      days.push({
        date: t[i].slice(0, 10),
        rain: isFinite(rain) && rain > 0 ? round1(rain) : 0,
        tmax: isFinite(tmax) ? round1(tmax) : null
      });
    }
    return days;
  }

  // keep today and later days only, so day 0 is always "today"
  function fromToday(days, today) {
    if (!today) return days;
    var out = days.filter(function (d) {
      return d.date >= today;
    });
    return out;
  }

  function get(loc, opts) {
    opts = opts || {};
    var today = opts.today || null;
    return new Promise(function (resolve) {
      if (!loc || !isFinite(loc.lat) || !isFinite(loc.lon)) return resolve(null);
      var key = keyFor(loc.lat, loc.lon);
      var cache = readCache();
      var hit = cache[key];
      var now = Date.now();

      if (hit && now - hit.at < FRESH_MS) {
        var fresh = fromToday(hit.days || [], today);
        if (fresh.length >= 1 && (!today || fresh[0].date === today)) {
          return resolve({ days: fresh, cached: true });
        }
      }

      var fallback = function () {
        if (hit && now - hit.at < 2 * 24 * 60 * 60 * 1000) {
          var old = fromToday(hit.days || [], today);
          if (old.length >= 1) return resolve({ days: old, cached: true });
        }
        resolve(null);
      };

      if (typeof window.fetch !== "function") return fallback();

      var url =
        "https://api.open-meteo.com/v1/forecast?latitude=" + encodeURIComponent(Number(loc.lat).toFixed(2)) +
        "&longitude=" + encodeURIComponent(Number(loc.lon).toFixed(2)) +
        "&daily=precipitation_sum,temperature_2m_max&forecast_days=4&timezone=auto";

      var done = false;
      var finish = function (fn) {
        if (done) return;
        done = true;
        fn();
      };
      var timer = setTimeout(function () {
        finish(fallback);
      }, TIMEOUT_MS);

      try {
        window
          .fetch(url)
          .then(function (res) {
            if (!res || !res.ok) throw new Error("bad answer");
            return res.json();
          })
          .then(function (json) {
            var days = parse(json);
            if (!days) throw new Error("unreadable answer");
            clearTimeout(timer);
            cache[key] = { at: Date.now(), days: days };
            writeCache(cache);
            var use = fromToday(days, today);
            finish(function () {
              if (use.length >= 1) resolve({ days: use, cached: false });
              else resolve(null);
            });
          })
          .catch(function () {
            clearTimeout(timer);
            finish(fallback);
          });
      } catch (e) {
        clearTimeout(timer);
        finish(fallback);
      }
    });
  }

  KS.weather = { get: get, parse: parse };
})();
