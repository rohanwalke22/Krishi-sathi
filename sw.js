/* Krishi Sathi - lets the app open without internet after the first visit.
   Change CACHE name whenever you update files so phones fetch the new ones. */
var CACHE = "krishi-sathi-v21";
var FILES = [
  "images/lib/amla_aphid.jpg",
  "images/lib/amla_barkcat.jpg",
  "images/lib/amla_gall.jpg",
  "images/lib/amla_mealybug.jpg",
  "images/lib/amla_necrosis.jpg",
  "images/lib/amla_rust.jpg",
  "images/lib/bajra_downy.jpg",
  "images/lib/bajra_ergot.jpg",
  "images/lib/ban_moko.jpg",
  "images/lib/ban_sigatoka.jpg",
  "images/lib/ber_mildew.jpg",
  "images/lib/brin_borer.jpg",
  "images/lib/brin_hadda.jpg",
  "images/lib/brin_littleleaf.jpg",
  "images/lib/cab_clubroot.jpg",
  "images/lib/cab_leafspot.jpg",
  "images/lib/cane_esb.jpg",
  "images/lib/cane_redrot.jpg",
  "images/lib/cane_stalkborer.jpg",
  "images/lib/cane_termite.jpg",
  "images/lib/chil_anthracnose.jpg",
  "images/lib/chil_borer.jpg",
  "images/lib/chil_thrips.jpg",
  "images/lib/chil_tobacco.jpg",
  "images/lib/chil_virus.jpg",
  "images/lib/cit_butterfly.jpg",
  "images/lib/cit_leafminer.jpg",
  "images/lib/cit_mealybug.jpg",
  "images/lib/cit_psylla.jpg",
  "images/lib/coco_budrot.jpg",
  "images/lib/coco_leafrot.jpg",
  "images/lib/coco_stembleed.jpg",
  "images/lib/coco_tanjore.jpg",
  "images/lib/cor_blight.jpg",
  "images/lib/cor_wilt.jpg",
  "images/lib/cot_blight.jpg",
  "images/lib/cot_bollworm.jpg",
  "images/lib/cot_leafspot.jpg",
  "images/lib/cot_rootrot.jpg",
  "images/lib/cot_whitefly.jpg",
  "images/lib/cuc_cercospora.jpg",
  "images/lib/cuc_cmv.jpg",
  "images/lib/cuc_downy.jpg",
  "images/lib/cuc_miner.jpg",
  "images/lib/cuc_powdery.jpg",
  "images/lib/cur_leafspot.jpg",
  "images/lib/fen_mildew.jpg",
  "images/lib/fen_rootrot.jpg",
  "images/lib/fig_anthracnose.jpg",
  "images/lib/fig_fruitfly.jpg",
  "images/lib/fig_leafspot.jpg",
  "images/lib/fig_mealybug.jpg",
  "images/lib/fig_mosaic.jpg",
  "images/lib/fig_rust.jpg",
  "images/lib/gar_anthracnose.jpg",
  "images/lib/gar_blackmould.jpg",
  "images/lib/gar_fusarium.jpg",
  "images/lib/gar_purple.jpg",
  "images/lib/gar_virus.jpg",
  "images/lib/gar_whiterot.jpg",
  "images/lib/gnut_collar.jpg",
  "images/lib/gnut_leafspot.jpg",
  "images/lib/gnut_tobacco.jpg",
  "images/lib/gram_ascochyta.jpg",
  "images/lib/gram_borer.jpg",
  "images/lib/gram_wilt.jpg",
  "images/lib/grape_anthracnose.jpg",
  "images/lib/grape_botrytis.jpg",
  "images/lib/grape_caterpillar.jpg",
  "images/lib/grape_downy.jpg",
  "images/lib/grape_powdery.jpg",
  "images/lib/guava_anthracnose.jpg",
  "images/lib/guava_borer.jpg",
  "images/lib/guava_fruitfly.jpg",
  "images/lib/guava_mealybug.jpg",
  "images/lib/guava_wilt.jpg",
  "images/lib/jack_borer.jpg",
  "images/lib/jack_budweevil.jpg",
  "images/lib/jack_dieback.jpg",
  "images/lib/jack_mealybug.jpg",
  "images/lib/jack_spittle.jpg",
  "images/lib/maize_blight.jpg",
  "images/lib/maize_borer.jpg",
  "images/lib/maize_charcoal.jpg",
  "images/lib/mango_anthracnose.jpg",
  "images/lib/mango_hopper.jpg",
  "images/lib/mango_malformation.jpg",
  "images/lib/mus_alternaria.jpg",
  "images/lib/mus_aphid.jpg",
  "images/lib/mus_paintedbug.jpg",
  "images/lib/mus_sawfly.jpg",
  "images/lib/mus_whiterust.jpg",
  "images/lib/okra_borer.jpg",
  "images/lib/okra_leafspot.jpg",
  "images/lib/okra_ymv.jpg",
  "images/lib/onion_blotch.jpg",
  "images/lib/onion_downy.jpg",
  "images/lib/onion_thrips.jpg",
  "images/lib/pap_anthracnose.jpg",
  "images/lib/pap_leafcurl.jpg",
  "images/lib/pap_mosaic.jpg",
  "images/lib/pap_powdery.jpg",
  "images/lib/pap_ringspot.jpg",
  "images/lib/pea_ascochyta.jpg",
  "images/lib/pea_downy.jpg",
  "images/lib/pea_miner.jpg",
  "images/lib/pea_podborer.jpg",
  "images/lib/pea_powdery.jpg",
  "images/lib/pea_rootrot.jpg",
  "images/lib/pea_rust.jpg",
  "images/lib/pea_weevil.jpg",
  "images/lib/pea_whiterot.jpg",
  "images/lib/pea_wilt.jpg",
  "images/lib/pom_anthracnose.jpg",
  "images/lib/pom_spot.jpg",
  "images/lib/pot_early.jpg",
  "images/lib/pot_late.jpg",
  "images/lib/pot_moth.jpg",
  "images/lib/pot_wilt.jpg",
  "images/lib/rice_blast.jpg",
  "images/lib/rice_borer.jpg",
  "images/lib/rice_bph.jpg",
  "images/lib/rice_sheath.jpg",
  "images/lib/sor_charcoal.jpg",
  "images/lib/sor_grainmold.jpg",
  "images/lib/sor_shootfly.jpg",
  "images/lib/soy_collar.jpg",
  "images/lib/soy_girdle.jpg",
  "images/lib/soy_mosaic.jpg",
  "images/lib/soy_tobacco.jpg",
  "images/lib/sun_alternaria.jpg",
  "images/lib/sun_bihar.jpg",
  "images/lib/sun_downy.jpg",
  "images/lib/sun_headrot.jpg",
  "images/lib/sun_necrosis.jpg",
  "images/lib/sun_powdery.jpg",
  "images/lib/sun_rust.jpg",
  "images/lib/sun_tobacco.jpg",
  "images/lib/sun_whitefly.jpg",
  "images/lib/tom_blight.jpg",
  "images/lib/tom_borer.jpg",
  "images/lib/tur_borer.jpg",
  "images/lib/tur_podfly.jpg",
  "images/lib/wheat_rust.jpg",
  "images/lib/wheat_termite.jpg",
  "images/lib/wm_alternaria.jpg",
  "images/lib/wm_anthracnose.jpg",
  "images/lib/wm_budnecrosis.jpg",
  "images/lib/wm_cmv.jpg",
  "images/lib/wm_downy.jpg",
  "images/lib/wm_fruitfly.jpg",
  "images/lib/wm_fusarium.jpg",
  "images/lib/wm_powdery.jpg",
  "./",
  "index.html",
  "manifest.json",
  "css/style.css",
  "js/i18n.js",
  "js/i18n2.js",
  "js/i18n3.js",
  "js/i18n4.js",
  "js/config.js",
  "js/crops.js",
  "js/engine.js",
  "js/places.js",
  "js/weather.js",
  "js/advice.js",
  "js/voice.js",
  "js/photo.js",
  "js/ai.js",
  "js/library.js",
  "js/storage.js",
  "js/speech.js",
  "js/ui.js",
  "js/screens.js",
  "js/app.js",
  "icons/icon-192.png",
  "icons/icon-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(FILES);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) {
            return k !== CACHE;
          })
          .map(function (k) {
            return caches.delete(k);
          })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  // weather and other websites are not ours: let the browser handle them
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return (
        hit ||
        fetch(e.request).catch(function () {
          return caches.match("index.html");
        })
      );
    })
  );
});
