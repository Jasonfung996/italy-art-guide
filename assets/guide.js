/* Shared Mobile Guide Engine v5 (v22) — Safe richText, Delegated Lightbox, Fast/Full Split, Deep-Link & Offline Fallback */
(function () {
  const BASE_PATH = location.pathname.replace(/[^/]*$/, "");
  const NS = "italy-guide:" + BASE_PATH + ":";
  const THEME_KEY = "italy-color-scheme";
  const ENGINE_DATA_VER = 22;

  function getMeta() {
    return document.querySelector('meta[name="color-scheme"]');
  }

  function currentRenderedDark() {
    const c = getMeta()?.content || "light dark";
    if (c === "dark") return true;
    if (c === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function updateThemeIcon() {
    const btn = document.getElementById("btnTheme");
    if (!btn) return;
    btn.textContent = currentRenderedDark() ? "☀️" : "🌙";
    btn.title = currentRenderedDark() ? "切换为浅色" : "切换为深色";
  }

  window.toggleTheme = function () {
    const sysDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const target = currentRenderedDark() ? "light" : "dark";
    const meta = getMeta();
    try {
      if ((target === "dark") === sysDark) {
        localStorage.removeItem(THEME_KEY);
        if (meta) meta.content = "light dark";
      } else {
        localStorage.setItem(THEME_KEY, target);
        if (meta) meta.content = target;
      }
    } catch (e) {
      if (meta) meta.content = target;
    }
    updateThemeIcon();
  };

  window.addEventListener("storage", (e) => {
    if (e.key === THEME_KEY) {
      const meta = getMeta();
      if (meta) meta.content = e.newValue || "light dark";
      updateThemeIcon();
    }
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", updateThemeIcon);
  document.addEventListener("DOMContentLoaded", updateThemeIcon);

  function normalize(str) {
    return (str || "")
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Safe inline bold renderer: HTML-escape first, then convert **bold** only */
  function richText(str) {
    return esc(str).replace(/\*\*([^*\n]+?)\*\*/g, "<strong>$1</strong>");
  }

  function safeUrl(u) {
    const s = String(u || "").trim();
    if (/^https?:\/\//i.test(s) || /^[a-z0-9._/-]+(?:#[a-zA-Z0-9_/-]+)?(?:\?[a-zA-Z0-9_=&-]+)?$/i.test(s)) {
      return s;
    }
    return "#";
  }

  function safeDecodeHash(raw) {
    try {
      return decodeURIComponent(raw || "");
    } catch (e) {
      return String(raw || "");
    }
  }

  /* Accessible Lightbox with popstate, Esc key, and focus restoration */
  let savedScrollY = 0;
  let lbOpen = false;
  let lbTriggerEl = null;

  function ensureLightbox() {
    let lb = document.getElementById("artLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "artLightbox";
      lb.className = "lightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.setAttribute("aria-label", "艺术品大图预览");
      lb.innerHTML =
        '<button type="button" class="lightbox-close" aria-label="关闭大图">✕</button>' +
        '<img id="lbImg" alt="">' +
        '<div class="lightbox-cap" id="lbCap"></div>';
      lb.addEventListener("click", (ev) => {
        if (ev.target === lb || ev.target.classList.contains("lightbox-close")) {
          closeLightbox();
        }
      });
      document.body.appendChild(lb);
    }
    return lb;
  }

  function closeLightbox() {
    if (lbOpen && history.state && history.state._italyLightbox) {
      history.back();
    } else {
      hideLightboxDom();
    }
  }

  function hideLightboxDom() {
    const lb = document.getElementById("artLightbox");
    if (lb) lb.classList.remove("open");
    lbOpen = false;
    window.scrollTo({ top: savedScrollY, behavior: "instant" });
    if (lbTriggerEl && typeof lbTriggerEl.focus === "function") {
      try {
        lbTriggerEl.focus({ preventScroll: true });
      } catch (e) {}
    }
    lbTriggerEl = null;
  }

  window.addEventListener("popstate", () => {
    if (lbOpen) hideLightboxDom();
  });

  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && lbOpen) {
      ev.preventDefault();
      closeLightbox();
    }
  });

  window.openLightbox = function (src, cap, triggerEl) {
    savedScrollY = window.scrollY;
    lbTriggerEl = triggerEl || document.activeElement;
    const lb = ensureLightbox();
    const imgEl = document.getElementById("lbImg");
    imgEl.src = src;
    imgEl.alt = cap || "";
    document.getElementById("lbCap").textContent = cap || "";
    lb.classList.add("open");
    lbOpen = true;
    const closeBtn = lb.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
    try {
      history.pushState({ _italyLightbox: true }, "");
    } catch (e) {}
  };

  window.ITALY_GUIDE_NS = NS;
  window.ITALY_RICH_TEXT = richText;

  window.initVenueGuide = function (DATA) {
    const STORE_KEY = NS + "venue-" + DATA.id;
    const defaultMode = DATA.defaultMode === "full" ? "full" : "fast";
    let state = {
      mode: defaultMode,
      zoneIdx: 0,
      zoneId: DATA.zones[0]?.id || "",
      showAll: false,
      done: {},
      dataVer: ENGINE_DATA_VER
    };

    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.done = parsed.done && typeof parsed.done === "object" ? parsed.done : {};
          state.showAll = Boolean(parsed.showAll);
          if (parsed.dataVer === ENGINE_DATA_VER && (parsed.mode === "fast" || parsed.mode === "full")) {
            state.mode = parsed.mode;
          }
          if (parsed.zoneId) {
            const byId = DATA.zones.findIndex((z) => z.id === parsed.zoneId);
            if (byId >= 0) {
              state.zoneIdx = byId;
              state.zoneId = parsed.zoneId;
            }
          } else if (typeof parsed.zoneIdx === "number" && DATA.zones[parsed.zoneIdx]) {
            state.zoneIdx = parsed.zoneIdx;
            state.zoneId = DATA.zones[parsed.zoneIdx].id;
          }
        }
      }
    } catch (e) {}

    const hasExplicitFast = DATA.zones.some((z) => z.arts.some((a) => typeof a.fast === "boolean"));

    function getZoneItems(z) {
      if (state.mode === "full") return z.arts;
      if (hasExplicitFast) return z.arts.filter((a) => a.fast === true);
      return z.arts.filter((a) => a.must || a.keepInFast);
    }

    function getArtSlug(a, idx) {
      if (a.id) return String(a.id);
      if (a.img) {
        const m = String(a.img).match(/\/([^/]+)\.[a-z0-9]+$/i);
        if (m) return m[1];
      }
      return "art-" + idx;
    }

    let shouldScrollToHash = false;
    let targetArtSlug = "";
    const hash = safeDecodeHash(location.hash || "");
    if (hash.startsWith("#z")) {
      const parts = hash.slice(1).split("/");
      const zid = parts[0];
      const aid = parts[1] || "";
      const idx = DATA.zones.findIndex((z) => z.id === zid);
      if (idx >= 0) {
        state.zoneIdx = idx;
        state.zoneId = DATA.zones[idx].id;
        state.showAll = false;
        shouldScrollToHash = true;
        if (aid) {
          targetArtSlug = aid;
          const visible = getZoneItems(DATA.zones[idx]);
          const foundInCur = visible.some((a, i) => getArtSlug(a, i) === aid);
          if (!foundInCur) {
            state.mode = "full";
          }
        }
      }
    }

    // Add keyboard accessibility to route map zones
    document.querySelectorAll(".svg-zone").forEach((el) => {
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          const zid = el.getAttribute("data-zone");
          if (zid) window.selectZoneById(zid);
        }
      });
    });

    function save() {
      try {
        state.zoneId = DATA.zones[state.zoneIdx]?.id || "";
        state.dataVer = ENGINE_DATA_VER;
        localStorage.setItem(STORE_KEY, JSON.stringify(state));
        localStorage.setItem(NS + "last-venue", JSON.stringify({ id: DATA.id, title: DATA.shortTitle, href: DATA.file }));
      } catch (e) {}
    }

    function renderArtCard(a, zoneLabel, artIdx) {
      const slug = getArtSlug(a, artIdx);
      const imgHtml = a.img
        ? `<button type="button" class="art-img-wrap ${a.imgContain ? "contain" : ""}" data-lb-src="${esc(a.img)}" data-lb-cap="${esc(a.title)}" data-finder="${esc(a.finder || "")}" aria-label="查看大图：${esc(a.title)}">
             <img src="${esc(a.img)}" alt="${esc(a.title)}" loading="lazy" decoding="async">
             <span class="zoom-pill">🔍 点击查看大图</span>
           </button>`
        : "";
      const relHtml = (a.relations || [])
        .map((r) => `<span class="rel-chip">${richText(r)}</span>`)
        .join("");
      const looksHtml = (a.looks || []).map((l) => `<li>${richText(l)}</li>`).join("");
      const storyHtml = a.story
        ? `<details><summary>▸ 30秒幕后故事 &amp; 历史背景</summary><div class="det-body"><p>${richText(a.story)}</p></div></details>`
        : "";
      const statusHtml = a.statusNote
        ? `<div class="rule-banner gold" style="margin:0 0 9px;">${richText(a.statusNote)}</div>`
        : "";
      const warnHtml = a.alert
        ? `<div class="rule-banner" style="margin:0 0 9px;">${richText(a.alert)}</div>`
        : "";
      const linksHtml = (a.links || [])
        .map(
          (lk) =>
            `<a class="ext-btn" href="${esc(safeUrl(lk.url))}" target="_blank" rel="noopener noreferrer">${esc(lk.label)} ↗</a>`
        )
        .join("");

      return `
        <article class="art-card ${a.must ? "must" : ""} ${a.alert ? "warn" : ""}" id="art-${esc(slug)}">
          ${imgHtml}
          <div class="art-body">
            ${zoneLabel ? `<div style="font-size:12px;color:var(--gold);font-weight:700;margin-bottom:4px;">${esc(zoneLabel)}</div>` : ""}
            <h3 class="art-title">${a.must ? "⭐ " : ""}${esc(a.title)}</h3>
            <div class="art-meta">${esc(a.meta)}</div>
            ${statusHtml}
            ${warnHtml}
            ${relHtml ? `<div class="rel-chips">${relHtml}</div>` : ""}
            <div class="finder-line"><strong>📍 在哪找：</strong>${richText(a.finder)}</div>
            <div class="look-box">
              <h4>👀 现场 30 秒盯这几点</h4>
              <ul>${looksHtml}</ul>
            </div>
            ${storyHtml}
            ${linksHtml ? `<div class="ext-links">${linksHtml}<span style="font-size:11.5px;color:var(--text-muted);align-self:center;">（联网延伸）</span></div>` : ""}
          </div>
        </article>`;
    }

    function renderZoneBlock(z, idx) {
      const items = getZoneItems(z);
      const hiddenCount = z.arts.length - items.length;
      const isDone = !!state.done[z.id];
      const specialHtml = z.specialBanner
        ? `<div class="rule-banner ${z.specialTone || ""}">${z.specialBanner}</div>`
        : "";
      const emptyMsg = z.optional
        ? `⚡ 速览模式默认跳过本可选支线（省时保主线）；如时间充裕，点击下方按钮即可展开全部 ${z.arts.length} 件展品。`
        : `⚡ 当前处于精华速览模式，本展区可快步穿过；点下方按钮切换完整版可查看全部 ${z.arts.length} 件展品。`;
      const cardsHtml = items.length
        ? items.map((a, i) => renderArtCard(a, "", i)).join("")
        : `<div class="empty-box">${emptyMsg}</div>`;
      const moreNote =
        hiddenCount > 0
          ? `<div style="text-align:center;margin:4px 0 14px;"><button type="button" class="seg-btn" style="flex:0;padding:8px 14px;" onclick="setMode('full')">展开本区其余 ${hiddenCount} 件展品（切换完整版）</button></div>`
          : "";

      return `
        <section id="zone-${esc(z.id)}" style="scroll-margin-top:125px;">
          <div class="zone-banner">
            <div class="zone-badge-row">
              <span class="zone-pill">📍 当前选择展区 · ${idx + 1}/${DATA.zones.length}</span>
              <span style="font-size:12.5px;color:var(--text-muted);">${esc(z.floor)} · 约 ${esc(state.mode === "fast" ? z.timeFast : z.timeFull)}</span>
            </div>
            <h2 class="zone-title">${esc(z.num)} ${esc(z.name)}</h2>
            <div class="zone-it">${esc(z.it)}</div>
            ${specialHtml}
            <div class="zone-origin"><strong>🚪 本展区怎么来的：</strong>${richText(z.origin)}</div>
            <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="seg-btn ${isDone ? "active" : ""}" style="flex:0 0 auto;min-height:36px;padding:4px 12px;" onclick="toggleDone('${esc(z.id)}')">${isDone ? "✅ 已逛完本展区" : "○ 标记本展区已逛"}</button>
            </div>
          </div>
          ${cardsHtml}
          ${moreNote}
        </section>`;
    }

    function updateProgressAndMap(isSearching) {
      const doneCount = DATA.zones.filter((z) => state.done[z.id]).length;
      const pct = Math.round((doneCount / DATA.zones.length) * 100);
      const fill = document.getElementById("progressFill");
      if (fill) fill.style.width = pct + "%";

      document.querySelectorAll(".svg-zone").forEach((el) => {
        const zid = el.getAttribute("data-zone");
        const curId = !state.showAll ? DATA.zones[state.zoneIdx]?.id : null;
        const isActive = zid === curId;
        el.classList.toggle("active", isActive);
        el.classList.toggle("done", !!state.done[zid]);
        el.setAttribute("aria-pressed", isActive ? "true" : "false");
      });

      const doneBtn = document.getElementById("bnavDone");
      const curZone = DATA.zones[state.zoneIdx];
      if (doneBtn && curZone) {
        doneBtn.style.visibility = isSearching ? "hidden" : "visible";
        const isD = !!state.done[curZone.id];
        doneBtn.classList.toggle("done-active", isD);
        doneBtn.innerHTML = isD ? "<span>✅</span><span>已打卡</span>" : "<span>○</span><span>打卡本区</span>";
      }

      const prevBtn = document.querySelector(".bottom-nav-inner .bnav-btn:first-child");
      const nextBtn = document.querySelector(".bottom-nav-inner .bnav-btn:last-child");
      if (prevBtn) prevBtn.disabled = !state.showAll && state.zoneIdx <= 0;
      if (nextBtn) nextBtn.disabled = !state.showAll && state.zoneIdx >= DATA.zones.length - 1;
    }

    function renderTabs() {
      const wrap = document.getElementById("zoneTabs");
      if (!wrap) return;
      const tabs = DATA.zones
        .map((z, i) => {
          const active = !state.showAll && i === state.zoneIdx;
          const done = !!state.done[z.id];
          const rawLabel = (z.shortName || z.name || "").replace(/^[①②③④⑤⑥⑦⑧⑨⑩\d.\s]+/, "");
          return `<button type="button" class="zone-tab ${active ? "active" : ""} ${done ? "done" : ""}" data-idx="${i}" onclick="selectZone(${i}, true)">${done ? "✓ " : ""}${esc(z.num)} ${esc(rawLabel)}</button>`;
        })
        .join("");
      const allBtn = `<button type="button" class="zone-tab ${state.showAll ? "active" : ""}" onclick="showAllZones()">📋 全部展区一览</button>`;
      wrap.innerHTML = tabs + allBtn;

      const activeTab = wrap.querySelector(".zone-tab.active");
      if (activeTab) {
        activeTab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    }

    function toggleSearchChrome(hide) {
      const main = document.querySelector("main.wrap");
      if (!main) return;
      Array.from(main.children).forEach((ch) => {
        if (ch.id !== "zonesContainer") {
          ch.classList.toggle("search-hidden", hide);
        }
      });
    }

    function renderContent() {
      const q = (document.getElementById("searchInput")?.value || "").trim();
      const clearBtn = document.getElementById("searchClear");
      if (clearBtn) clearBtn.classList.toggle("show", q.length > 0);
      const box = document.getElementById("zonesContainer");
      if (!box) return;

      if (q) {
        toggleSearchChrome(true);
        const nq = normalize(q);
        const hits = [];
        DATA.zones.forEach((z) => {
          const zMatch = normalize(z.num + " " + z.name + " " + z.it + " " + z.floor + " " + (z.keywords || "")).includes(nq);
          z.arts.forEach((a, i) => {
            const hay = normalize(
              a.title + " " + a.meta + " " + (a.keywords || "") + " " + a.finder + " " + (a.relations || []).join(" ") + " " + (a.looks || []).join(" ") + " " + (a.story || "")
            );
            if (zMatch || hay.includes(nq)) {
              hits.push({ a, i, label: `${z.num} ${z.name}（${z.floor}）` });
            }
          });
        });
        box.innerHTML =
          `<div class="search-banner"><span>🔍 搜到 <strong>${hits.length}</strong> 条匹配「${esc(q)}」</span><button type="button" class="seg-btn" style="flex:0;min-height:30px;padding:2px 10px;" onclick="clearSearch()">退出搜索</button></div>` +
          (hits.length
            ? hits.map((h) => renderArtCard(h.a, h.label, h.i)).join("")
            : '<div class="empty-box">没有找到匹配展品，试试搜厅号（如 A38 / R4 / 8）、画家名（如 拉斐尔 / Bernini）或关键词。</div>');
        updateProgressAndMap(true);
        return;
      }

      toggleSearchChrome(false);
      if (state.showAll) {
        box.innerHTML = DATA.zones.map((z, i) => renderZoneBlock(z, i)).join("");
      } else {
        const z = DATA.zones[state.zoneIdx] || DATA.zones[0];
        box.innerHTML = renderZoneBlock(z, state.zoneIdx);
      }
      renderTabs();
      updateProgressAndMap(false);
    }

    // Delegated Lightbox click & offline image error fallback
    const containerEl = document.getElementById("zonesContainer");
    if (containerEl) {
      containerEl.addEventListener("click", (ev) => {
        const retryBtn = ev.target.closest("[data-retry-img]");
        if (retryBtn) {
          ev.stopPropagation();
          const wrap = retryBtn.closest(".art-img-fallback");
          const src = retryBtn.getAttribute("data-retry-img");
          const cap = retryBtn.getAttribute("data-retry-cap") || "";
          const finder = retryBtn.getAttribute("data-retry-finder") || "";
          if (wrap && src) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "art-img-wrap";
            btn.setAttribute("data-lb-src", src);
            btn.setAttribute("data-lb-cap", cap);
            btn.setAttribute("data-finder", finder);
            btn.setAttribute("aria-label", "查看大图：" + cap);
            btn.innerHTML = `<img src="${esc(src)}" alt="${esc(cap)}" decoding="async"><span class="zoom-pill">🔍 点击查看大图</span>`;
            wrap.replaceWith(btn);
          }
          return;
        }
        const imgBtn = ev.target.closest(".art-img-wrap[data-lb-src]");
        if (imgBtn) {
          window.openLightbox(imgBtn.dataset.lbSrc, imgBtn.dataset.lbCap, imgBtn);
        }
      });

      containerEl.addEventListener(
        "error",
        (ev) => {
          const img = ev.target;
          if (!img || img.tagName !== "IMG") return;
          const btn = img.closest(".art-img-wrap");
          if (!btn) return;
          const src = btn.dataset.lbSrc || img.getAttribute("src") || "";
          const cap = btn.dataset.lbCap || img.alt || "展品参考图";
          const finder = btn.dataset.finder || "";
          const fb = document.createElement("div");
          fb.className = "art-img-fallback";
          fb.innerHTML =
            `<div>🖼️ <strong>${esc(cap)}</strong></div>` +
            `<div>当前图片暂未离线加载成功${finder ? " · 📍 " + esc(finder.slice(0, 48)) : ""}</div>` +
            `<button type="button" class="seg-btn" style="flex:0;min-height:34px;padding:4px 12px;" data-retry-img="${esc(src)}" data-retry-cap="${esc(cap)}" data-retry-finder="${esc(finder)}">🔄 重试加载图片</button>`;
          btn.replaceWith(fb);
        },
        true
      );
    }

    window.selectZone = function (idx, scrollToZone) {
      state.zoneIdx = Math.max(0, Math.min(DATA.zones.length - 1, idx));
      state.zoneId = DATA.zones[state.zoneIdx]?.id || "";
      state.showAll = false;
      const si = document.getElementById("searchInput");
      if (si && si.value) si.value = "";
      save();
      renderContent();
      if (scrollToZone) {
        const el = document.getElementById("zoneTabsAnchor");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    window.selectZoneById = function (zid) {
      const i = DATA.zones.findIndex((z) => z.id === zid);
      if (i >= 0) window.selectZone(i, true);
    };

    window.showAllZones = function () {
      state.showAll = true;
      save();
      renderContent();
    };

    window.stepZone = function (delta) {
      let next = state.zoneIdx + delta;
      if (state.mode === "fast") {
        while (next >= 0 && next < DATA.zones.length && DATA.zones[next].optional && getZoneItems(DATA.zones[next]).length === 0) {
          next += delta;
        }
      }
      if (next >= 0 && next < DATA.zones.length) {
        window.selectZone(next, true);
      }
    };

    window.toggleDone = function (zid) {
      const id = zid || DATA.zones[state.zoneIdx]?.id;
      if (!id) return;
      state.done[id] = !state.done[id];
      save();
      renderContent();
    };

    window.setMode = function (m) {
      state.mode = m === "full" ? "full" : "fast";
      document.getElementById("btnFast")?.classList.toggle("active", state.mode === "fast");
      document.getElementById("btnFull")?.classList.toggle("active", state.mode === "full");
      save();
      renderContent();
    };

    window.clearSearch = function () {
      const si = document.getElementById("searchInput");
      if (si) si.value = "";
      renderContent();
    };

    window.toggleMapCard = function () {
      const mapEl = document.getElementById("mapCard");
      if (mapEl) mapEl.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    window.openOriginCard = function () {
      const det = document.getElementById("originDetails");
      if (det) {
        det.open = true;
        det.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    document.getElementById("searchInput")?.addEventListener("input", renderContent);

    if (hash.startsWith("#search=")) {
      const si = document.getElementById("searchInput");
      if (si) si.value = hash.slice(8);
    }

    updateThemeIcon();
    document.getElementById("btnFast")?.classList.toggle("active", state.mode === "fast");
    document.getElementById("btnFull")?.classList.toggle("active", state.mode === "full");
    renderContent();

    if (shouldScrollToHash) {
      setTimeout(() => {
        const artEl = targetArtSlug ? document.getElementById("art-" + targetArtSlug) : null;
        const el = artEl || document.getElementById("zoneTabsAnchor");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 90);
    }
  };

  window.SW_STATUS = "pending";
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("./sw.js")
        .then(() => {
          window.SW_STATUS = "ok";
        })
        .catch((err) => {
          window.SW_STATUS = "error:" + (err?.message || "blocked");
        });
    });
  } else {
    window.SW_STATUS = "unsupported";
  }
})();
