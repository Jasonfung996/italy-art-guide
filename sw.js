/* Scoped Service Worker v29 — Full Milan Wishlist (+6 Spots: Piumelli, Ditta, Sorbillo, Non Solo Lesso, Caffe Napoli, San Giorgio) */
const SCOPE_PREFIX = `italy-art-guide:${self.registration.scope}:`;
const CACHE_NAME = `${SCOPE_PREFIX}v29`;

const REQUIRED_SHELL = [
  "./",
  "./index.html",
  "./map.html",
  "./food.html",
  "./colosseum.html",
  "./borghese.html",
  "./vatican.html",
  "./florence.html",
  "./uffizi.html",
  "./milan.html",
  "./landmarks.html",
  "./phrases.html",
  "./credits.html",
  "./manifest.json",
  "./assets/guide.css",
  "./assets/guide.js",
  "./assets/map-data.js",
  "./assets/leaflet/leaflet.css",
  "./assets/leaflet/leaflet.js"
];

const ART_IMAGES = [
  "./assets/art/aeneas_anchise.jpg",
  "./assets/art/annunciation_leonardo.jpg",
  "./assets/art/apollo_daphne.jpg",
  "./assets/art/arch_constantine.jpg",
  "./assets/art/arch_titus.jpg",
  "./assets/art/bacchus_caravaggio.jpg",
  "./assets/art/baldachin_bernini.jpg",
  "./assets/art/basilica_maxentius.jpg",
  "./assets/art/belvedere_torso.jpg",
  "./assets/art/bernini_david.jpg",
  "./assets/art/bg_amalthea.jpg",
  "./assets/art/bg_barocci_aeneas.jpg",
  "./assets/art/bg_bassano_supper.jpg",
  "./assets/art/bg_bernini_self.jpg",
  "./assets/art/bg_bernini_truth.jpg",
  "./assets/art/bg_cranach_venus.jpg",
  "./assets/art/bg_cumaean_sibyl.jpg",
  "./assets/art/bg_curtius.jpg",
  "./assets/art/bg_danae.jpg",
  "./assets/art/bg_diana_hunt.jpg",
  "./assets/art/bg_dossi_melissa.jpg",
  "./assets/art/bg_hermaphroditus.jpg",
  "./assets/art/bg_lanfranco_gods.jpg",
  "./assets/art/bg_lotto_gentleman.jpg",
  "./assets/art/bg_lotto_madonna.jpg",
  "./assets/art/bg_messina_man.jpg",
  "./assets/art/bg_palafrenieri.jpg",
  "./assets/art/bg_rubens_deposition.jpg",
  "./assets/art/bg_rubens_susanna.jpg",
  "./assets/art/bg_satyr_dolphin.jpg",
  "./assets/art/bg_sick_bacchus.jpg",
  "./assets/art/bg_st_jerome.jpg",
  "./assets/art/bg_st_john.jpg",
  "./assets/art/bg_titian_blindfold.jpg",
  "./assets/art/bg_unicorn.jpg",
  "./assets/art/bg_veronese_fishes.jpg",
  "./assets/art/bg_zucchi_psyche.jpg",
  "./assets/art/birth_of_venus.jpg",
  "./assets/art/borghese_mosaic.jpg",
  "./assets/art/boy_basket_fruit.jpg",
  "./assets/art/bramante_staircase.jpg",
  "./assets/art/caravaggio_david.jpg",
  "./assets/art/colosseum_attic.jpg",
  "./assets/art/colosseum_ext.jpg",
  "./assets/art/colosseum_hypogeum.jpg",
  "./assets/art/creation_of_adam.jpg",
  "./assets/art/dome_fresco.jpg",
  "./assets/art/donatello_magdalene.jpg",
  "./assets/art/donitondo.jpg",
  "./assets/art/florence_dome.jpg",
  "./assets/art/florence_pieta.jpg",
  "./assets/art/galleria_vittorio.jpg",
  "./assets/art/gallery_maps.jpg",
  "./assets/art/gates_of_paradise.jpg",
  "./assets/art/gipsoteca_bartolini.jpg",
  "./assets/art/house_of_augustus.jpg",
  "./assets/art/laocoon.jpg",
  "./assets/art/last_judgment.jpg",
  "./assets/art/last_supper.jpg",
  "./assets/art/lippi_madonna.jpg",
  "./assets/art/medici_viola.jpg",
  "./assets/art/medusa_caravaggio.jpg",
  "./assets/art/michelangelo_david.jpg",
  "./assets/art/michelangelo_prisoners.jpg",
  "./assets/art/milan_duomo.jpg",
  "./assets/art/milan_duomo_interior.jpg",
  "./assets/art/montorfano_crucifixion.jpg",
  "./assets/art/ognissanti_madonna.jpg",
  "./assets/art/palatine_hill.jpg",
  "./assets/art/paolina_venus.jpg",
  "./assets/art/pieta_michelangelo.jpg",
  "./assets/art/primavera.jpg",
  "./assets/art/proserpina.jpg",
  "./assets/art/rape_sabine.jpg",
  "./assets/art/acc_allori_annunciation.jpg",
  "./assets/art/acc_bartolini_fiducia.jpg",
  "./assets/art/acc_botticelli_mare.jpg",
  "./assets/art/acc_bronzino_deposition.jpg",
  "./assets/art/acc_cassone_adimari.jpg",
  "./assets/art/acc_cristofori_spinet.jpg",
  "./assets/art/acc_lippi_deposition.jpg",
  "./assets/art/acc_lorenzo_monaco.jpg",
  "./assets/art/acc_orcagna_pentecost.jpg",
  "./assets/art/acc_pacino_tree.jpg",
  "./assets/art/acc_perugino_vallombrosa.jpg",
  "./assets/art/acc_pieta_palestrina.jpg",
  "./assets/art/acc_pontormo_venus.jpg",
  "./assets/art/acc_san_matteo.jpg",
  "./assets/art/acc_taddeo_gaddi.jpg",
  "./assets/art/acc_uccello_thebaid.jpg",
  "./assets/art/raphael_deposition.jpg",
  "./assets/art/raphael_goldfinch.jpg",
  "./assets/art/roman_forum.jpg",
  "./assets/art/sacred_profane_love.jpg",
  "./assets/art/san_bernardino_ossa.jpg",
  "./assets/art/santa_reparata_crypt.jpg",
  "./assets/art/school_of_athens.jpg",
  "./assets/art/scipione_bust.jpg",
  "./assets/art/st_bartholomew.jpg",
  "./assets/art/st_peters_square.jpg",
  "./assets/art/temple_caesar.jpg",
  "./assets/art/titian_annunciation.jpg",
  "./assets/art/uccello_clock.jpg",
  "./assets/art/urbino_diptych.jpg",
  "./assets/art/venus_urbino.jpg",
  "./assets/art/vt_alexander_vii.jpg",
  "./assets/art/vt_antinous_osiris.jpg",
  "./assets/art/vt_apollo_belvedere.jpg",
  "./assets/art/vt_apollo_sauroctonus.jpg",
  "./assets/art/vt_augustus_prima_porta.jpg",
  "./assets/art/vt_biga_chariot.jpg",
  "./assets/art/vt_borgia_pinturicchio.jpg",
  "./assets/art/vt_botticelli_moses.jpg",
  "./assets/art/vt_candelabri.jpg",
  "./assets/art/vt_canova_perseus.jpg",
  "./assets/art/vt_caravaggio_entombment.jpg",
  "./assets/art/vt_cathedra_petri.jpg",
  "./assets/art/vt_deliverance_peter.jpg",
  "./assets/art/vt_delivery_keys.jpg",
  "./assets/art/vt_delphic_sibyl.jpg",
  "./assets/art/vt_discobolus.jpg",
  "./assets/art/vt_disputa.jpg",
  "./assets/art/vt_fire_borgo.jpg",
  "./assets/art/vt_gilded_hercules.jpg",
  "./assets/art/vt_heliodorus.jpg",
  "./assets/art/vt_leo_attila.jpg",
  "./assets/art/vt_leonardo_jerome.jpg",
  "./assets/art/vt_longinus.jpg",
  "./assets/art/vt_mass_bolsena.jpg",
  "./assets/art/vt_milvian_bridge.jpg",
  "./assets/art/vt_nero_basin.jpg",
  "./assets/art/vt_nile_god.jpg",
  "./assets/art/vt_parnassus.jpg",
  "./assets/art/vt_pigna_sphere.jpg",
  "./assets/art/vt_porphyry_sarcophagus.jpg",
  "./assets/art/vt_room_animals.jpg",
  "./assets/art/vt_sistine_fall.jpg",
  "./assets/art/vt_sleeping_ariadne.jpg",
  "./assets/art/vt_st_peter_bronze.jpg",
  "./assets/art/vt_tapestry_innocents.jpg",
  "./assets/art/vt_tapestry_resurrection.jpg",
  "./assets/art/vt_transfiguration.jpg",
  "./assets/art/vt_vangogh_pieta.jpg",
  "./assets/landmarks/accademia_bridge.jpg",
  "./assets/landmarks/acqua_alta.jpg",
  "./assets/landmarks/arco_della_pace.jpg",
  "./assets/landmarks/bocca_verita.jpg",
  "./assets/landmarks/bridge_of_sighs.jpg",
  "./assets/landmarks/burano_island.jpg",
  "./assets/landmarks/castel_sant_angelo.jpg",
  "./assets/landmarks/italy_cafe_cover.jpg",
  "./assets/landmarks/italy_food_cover.jpg",
  "./assets/landmarks/love_sculpture.jpg",
  "./assets/landmarks/murano_island.jpg",
  "./assets/landmarks/pantheon_rome.jpg",
  "./assets/landmarks/piazza_navona.jpg",
  "./assets/landmarks/piazza_signoria.jpg",
  "./assets/landmarks/piazza_venezia.jpg",
  "./assets/landmarks/piazzale_michelangelo.jpg",
  "./assets/landmarks/pincio_sunset.jpg",
  "./assets/landmarks/pisa_tower.jpg",
  "./assets/landmarks/ponte_vecchio.jpg",
  "./assets/landmarks/rialto_bridge.jpg",
  "./assets/landmarks/san_marco_square.jpg",
  "./assets/landmarks/sant_ignazio.jpg",
  "./assets/landmarks/santa_croce.jpg",
  "./assets/landmarks/sforza_castle.jpg",
  "./assets/landmarks/spanish_steps.jpg",
  "./assets/landmarks/trevi_fountain.jpg",
  "./assets/food/dish_affogato.jpg",
  "./assets/food/dish_amatriciana.jpg",
  "./assets/food/dish_baccala_cicchetti.jpg",
  "./assets/food/dish_bistecca.jpg",
  "./assets/food/dish_burano_bussola.jpg",
  "./assets/food/dish_cacio_pepe.jpg",
  "./assets/food/dish_chinese_bbq.jpg",
  "./assets/food/dish_cotoletta.jpg",
  "./assets/food/dish_couscous.jpg",
  "./assets/food/dish_espresso.jpg",
  "./assets/food/dish_fritto_misto.jpg",
  "./assets/food/dish_gelato.jpg",
  "./assets/food/dish_granita_caffe.jpg",
  "./assets/food/dish_lampredotto.jpg",
  "./assets/food/dish_maritozzo.jpg",
  "./assets/food/dish_panzerotto.jpg",
  "./assets/food/dish_pho.jpg",
  "./assets/food/dish_pizza_napoletana.jpg",
  "./assets/food/dish_pizza_taglio.jpg",
  "./assets/food/dish_risotto_ossobuco.jpg",
  "./assets/food/dish_schiacciata.jpg",
  "./assets/food/dish_seafood_pasta.jpg",
  "./assets/food/dish_suppli.jpg",
  "./assets/food/dish_tiramisu.jpg",
  "./assets/food/dish_torta_pastry.jpg",
  "./assets/food/env_antico_vinaio.jpg",
  "./assets/food/env_bacaro_venice.jpg",
  "./assets/food/env_caffe_florian.jpg",
  "./assets/food/env_caffe_gilli.jpg",
  "./assets/food/env_mercato_nerbone.jpg",
  "./assets/food/env_sant_eustachio.jpg",
  "./assets/food/env_smn_pharmacy.jpg",
  "./assets/food/env_trattoria_rome.jpg",
  "./assets/food/env_vivoli.jpg"
];

const AUDIO_CLIPS = [
  "./assets/audio/01_buongiorno.m4a",
  "./assets/audio/02_buonasera.m4a",
  "./assets/audio/03_grazie.m4a",
  "./assets/audio/04_mi_scusi.m4a",
  "./assets/audio/05_permesso.m4a",
  "./assets/audio/06_non_capisco.m4a",
  "./assets/audio/07_inglese.m4a",
  "./assets/audio/08_al_banco.m4a",
  "./assets/audio/09_un_caffe.m4a",
  "./assets/audio/10_cappuccino.m4a",
  "./assets/audio/11_senza_zucchero.m4a",
  "./assets/audio/12_granita.m4a",
  "./assets/audio/13_affogato.m4a",
  "./assets/audio/14_gelato.m4a",
  "./assets/audio/15_tavolo_due.m4a",
  "./assets/audio/16_acqua_naturale.m4a",
  "./assets/audio/17_acqua_frizzante.m4a",
  "./assets/audio/18_dividiamo.m4a",
  "./assets/audio/19_lampredotto.m4a",
  "./assets/audio/20_al_sangue.m4a",
  "./assets/audio/21_senza_glutine_allergia.m4a",
  "./assets/audio/22_il_conto.m4a",
  "./assets/audio/23_carta.m4a",
  "./assets/audio/24_tax_free.m4a",
  "./assets/audio/25_quanto_costa.m4a",
  "./assets/audio/26_bagno.m4a",
  "./assets/audio/27_binario.m4a",
  "./assets/audio/28_foto.m4a",
  "./assets/audio/29_no_grazie.m4a",
  "./assets/audio/30_aiuto.m4a"
];

const SHELL_SET = new Set(
  REQUIRED_SHELL.map((p) => new URL(p, self.registration.scope).href)
);

const ALLOWED_SET = new Set(
  [...REQUIRED_SHELL, ...ART_IMAGES, ...AUDIO_CLIPS].map((p) => new URL(p, self.registration.scope).href)
);

async function migrateMediaFromOldCaches(newCache) {
  try {
    const keys = await caches.keys();
    const oldKeys = keys.filter((k) => k.startsWith(SCOPE_PREFIX) && k !== CACHE_NAME);
    const mediaUrls = [...ART_IMAGES, ...AUDIO_CLIPS].map((p) => new URL(p, self.registration.scope).href);
    for (const ok of oldKeys) {
      const oldCache = await caches.open(ok);
      for (const u of mediaUrls) {
        const hit = await oldCache.match(u);
        if (hit) {
          const already = await newCache.match(u);
          if (!already) await newCache.put(u, hit);
        }
      }
      await caches.delete(ok);
    }
  } catch (e) {}
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Only fetch lightweight HTML/JS/CSS shell (~400KB) so updates activate in <1s even on 4G roaming!
      await Promise.all(
        REQUIRED_SHELL.map((u) => {
          const key = new URL(u, self.registration.scope).href;
          return fetch(key, { cache: "no-store" }).then((resp) => {
            if (resp && resp.status === 200) return cache.put(key, resp);
          });
        })
      );
      await self.skipWaiting();
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => migrateMediaFromOldCaches(cache))
      .then(() => self.clients.claim())
  );
});

async function respondRangeIfNeeded(req, fullResp) {
  if (!fullResp || fullResp.status !== 200) return fullResp;
  const rangeHeader = req.headers.get("range");
  if (!rangeHeader) return fullResp;
  const m = /^bytes=(\d+)-(\d*)$/i.exec(rangeHeader.trim());
  if (!m) return fullResp;
  const buf = await fullResp.clone().arrayBuffer();
  const total = buf.byteLength;
  const start = Number(m[1]);
  const end = m[2] ? Math.min(Number(m[2]), total - 1) : total - 1;
  if (start >= total || start > end) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${total}` }
    });
  }
  const chunk = buf.slice(start, end + 1);
  return new Response(chunk, {
    status: 206,
    statusText: "Partial Content",
    headers: {
      "Content-Type": fullResp.headers.get("Content-Type") || "audio/mp4",
      "Content-Length": String(chunk.byteLength),
      "Content-Range": `bytes ${start}-${end}/${total}`,
      "Accept-Ranges": "bytes"
    }
  });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (!url.href.startsWith(self.registration.scope)) return;
  const canonicalUrl = url.origin + url.pathname;
  const isAllowlisted = ALLOWED_SET.has(canonicalUrl);
  const isShell = SHELL_SET.has(canonicalUrl) || req.mode === "navigate";

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const hasRange = req.headers.has("range");
      const cached = await cache.match(canonicalUrl);
      if (cached && hasRange) {
        return respondRangeIfNeeded(req, cached);
      }

      // NETWORK-FIRST for HTML / JS / CSS shell (with 3.5s timeout fallback to cache for museums/offline!)
      if (isShell) {
        try {
          const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
          const timer = ctrl ? setTimeout(() => ctrl.abort(), 3500) : null;
          const netResp = await fetch(req, { cache: "no-cache", signal: ctrl ? ctrl.signal : undefined });
          if (timer) clearTimeout(timer);
          if (netResp && netResp.status === 200) {
            if (isAllowlisted) {
              try { await cache.put(canonicalUrl, netResp.clone()); } catch (e) {}
            }
            return netResp;
          }
        } catch (e) {}
        if (cached) return cached;
      }

      // CACHE-FIRST for heavy media (images & audio) — instant offline speed
      if (cached) return cached;

      try {
        const netResp = await fetch(req);
        if (netResp && netResp.status === 200 && !hasRange && isAllowlisted) {
          try { await cache.put(canonicalUrl, netResp.clone()); } catch (e) {}
        }
        if (netResp) return netResp;
      } catch (e) {}

      return new Response("Offline: resource not cached yet.", {
        status: 503,
        statusText: "Service Unavailable",
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    })
  );
});
