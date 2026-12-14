/* ============================================================================
 * PRIOVEX | LABS — Core v0.11 · VEXORA™ v0.021 · LUMAVEX™ v0.021
 * Unbiased 12-Mode / 10-Rhythm Audio Engine · 12-World / 10-Geometry Visuals
 * Sitewide High Scoring · Smart IP I18N · Universal Rec Studio
 * ============================================================================ */
(function () {
  "use strict";

  const CORE_VERSION = "0.11";
  const ENGINE_VERSION = "0.021";

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }
  window.PRIOVEX_ESC = escHtml;

  // Cryptographic Anti-Repeat Randomizer (Zero bias, history-aware across last 3 picks!)
  window.PRIOVEX_RNG = (function () {
    function u32() {
      try {
        if (window.crypto && window.crypto.getRandomValues) {
          const a = new Uint32Array(1);
          window.crypto.getRandomValues(a);
          return a[0] >>> 0;
        }
      } catch (e) {}
      return ((Date.now() ^ Math.floor(Math.random() * 0xFFFFFFFF)) >>> 0);
    }
    function float01() { return u32() / 4294967296; }
    function rangeInt(min, max) {
      if (max <= min) return min;
      return min + (u32() % (max - min + 1));
    }
    function pickIndex(len, scopeKey) {
      if (!len || len <= 1) return 0;
      const storeKey = scopeKey ? ("pvx_hist_" + scopeKey) : null;
      let hist = [];
      if (storeKey) {
        try {
          const raw = sessionStorage.getItem(storeKey);
          if (raw) hist = JSON.parse(raw);
          if (!Array.isArray(hist)) hist = [];
        } catch (e) { hist = []; }
      }
      const maxMem = Math.min(3, Math.max(1, len - 1));
      const pool = [];
      for (let i = 0; i < len; i++) { if (!hist.includes(i)) pool.push(i); }
      const chosen = pool.length ? pool[u32() % pool.length] : (u32() % len);
      if (storeKey) {
        hist.push(chosen);
        while (hist.length > maxMem) hist.shift();
        try { sessionStorage.setItem(storeKey, JSON.stringify(hist)); } catch (e) {}
      }
      return chosen;
    }
    function pickItem(arr, scopeKey) { return (Array.isArray(arr) && arr.length) ? arr[pickIndex(arr.length, scopeKey)] : null; }
    return { u32, float01, rangeInt, pickIndex, pickItem };
  })();

  const FALLBACK_REGISTRY = {"hubVersion": "0.11", "brand": {"name": "PRIOVEX | LABS", "url": "./index.html", "canonicalOrigin": "https://labs.priovex.app", "socialHandle": "@priovexofficial", "socialUrl": "https://x.com/priovexofficial", "tagline": "Touch · Sound · Visuals · Games"}, "engine": {"name": "VEXORA™", "version": "0.021", "fullName": "PRIOVEX VEXORA™ Audio Engine v0.021", "tagline": "Unbiased 12-Mode · 10-Rhythm · Euclidean Generative Audio Engine"}, "visualEngine": {"name": "LUMAVEX™", "version": "0.021", "fullName": "PRIOVEX LUMAVEX™ Visual Engine v0.021", "tagline": "12-World · 10-Geometry · 60fps Starry Dust Visual Engine"}, "ecosystem": [{"id": "quant-intel", "division": "QUANT & INTELLIGENCE", "label": "PRIOVEX Markets & Global Intelligence", "shortLabel": "Markets & Intel Terminal", "url": "https://markets.priovex.app", "description": "Live equity & options screening, technical charts, GDELT conflict radar, and real-time market intelligence."}], "apps": [{"id": "velvet-voltage", "num": "01", "title": "VELVET VOLTAGE", "subtitle": "VEXORA™ Audio + LUMAVEX™ Algorithmic Visuals · 8 Classic Worlds", "category": "Flagship Studio", "file": "velvet-voltage.html", "visualTheme": "velvet", "standalone": true, "featured": true, "badge": "VEXORA™ + LUMAVEX™", "bpm": "92–126 BPM", "accent": "#e8b86d", "accentSecondary": "#58c9ec", "description": "Every launch composes a warm, neutral-entry musical progression and a brand-new multi-layer LUMAVEX™ visual world, plus 8 classic gallery installations, consolidated 3-tab dock, and Dual A+V / 24-bit WAV recording.", "tags": ["VEXORA™ Audio", "LUMAVEX™ Visuals", "8 Art Worlds", "Dual A+V + WAV"], "tutorial": [{"title": "Unique Seed Every Startup", "body": "Rolls a fresh VEXORA™ musical seed and LUMAVEX™ algorithmic visual genome on every launch. Tap '↻ New Seed' anytime to generate a new world."}, {"title": "Touch Directly on Canvas", "body": "Tap or glide across the full-screen canvas to play luminous harmonics and spark ribbons with zero-lag coalesced touch."}, {"title": "Consolidated 3-Tab Studio Dock", "body": "Streamlined into 3 hubs: Visuals, Sound & FX (Groove/Stems + Master LPF/XY Pad), and Rec & Vault."}]}, {"id": "sunken-nave", "num": "02", "title": "THE SUNKEN NAVE", "subtitle": "Submerged Gothic Cathedral · Octobass & Hydro-Organ", "category": "Flagship Studio", "file": "sunken-nave.html", "visualTheme": "cathedral", "standalone": true, "featured": true, "badge": "LUMAVEX™ Cathedral · VEXORA™", "bpm": "118–132 BPM", "accent": "#22d3ee", "accentSecondary": "#818cf8", "description": "3D submerged gothic cathedral with 10 HRTF stems, distortion-free Butterworth Hydro Pressure filtering, Hold/Latch ON by default, 120 Hz LR4 mono sub, and Universal Rec Studio.", "tags": ["Octobass", "Hydro-Organ", "LUMAVEX™ Seeds", "Latched XY"], "tutorial": [{"title": "3D Cathedral Depth", "body": "Tap PLAY to awaken the submerged gothic cathedral and its 10 mixable HRTF spatial stems. Drag across the canvas to steer through the arches."}, {"title": "Clean Hydro Pressure & Latched XY", "body": "Open FX & Touch XY to sweep the distortion-free Hydro Pressure filter and smooth gate. Hold / Latch is ON by default."}]}, {"id": "night-current", "num": "03", "title": "NIGHT CURRENT", "subtitle": "3D Binaural Doppler Velocity Studio · Liquid DnB & UKG", "category": "Flagship Studio", "file": "night-current.html", "visualTheme": "highway", "standalone": true, "featured": true, "badge": "LUMAVEX™ Doppler · VEXORA™", "bpm": "134–174 BPM", "accent": "#22e6ff", "accentSecondary": "#ff922b", "description": "3D nocturnal wet-asphalt highway engine with 10-stem HRTF mixer, 4 DnB / UKG / Breakbeat kits, Latched Touch XY Doppler velocity & smooth slicer, zero-distortion M/S mastering, and Universal Rec Studio.", "tags": ["Liquid DnB", "Doppler HRTF", "LUMAVEX™ Seeds", "60fps HD Rec"], "tutorial": [{"title": "Nocturnal Doppler Velocity", "body": "Tap PLAY to ignite the wet-asphalt highway engine across Liquid DnB (174), Deep Roller (172), Nocturnal UKG (134), and Cinematic Breakbeat (140)."}, {"title": "3D Highway & Latched Doppler XY", "body": "Drag the canvas to steer camera yaw/pitch. Open FX & Touch XY to lock Doppler fly-by speed and smooth slicing."}]}, {"id": "inside-the-spruce", "num": "04", "title": "INSIDE THE SPRUCE", "subtitle": "3D Acoustic Soundbox · 4 Procedural Wood Chambers", "category": "Flagship Studio", "file": "spruce.html", "visualTheme": "spruce", "standalone": true, "featured": true, "badge": "LUMAVEX™ Spruce · VEXORA™", "bpm": "96–126 BPM", "accent": "#f5a642", "accentSecondary": "#49b6a8", "description": "Step inside a resonant amber acoustic soundbox. Swipe across the 4 glowing strings to play live harmonics, switch 4 procedural stereo wood convolver rooms, shape 10 HRTF stems, and capture Dual A+V or 24-bit WAV.", "tags": ["Touch Strings", "4 Wood Rooms", "LUMAVEX™ Seeds", "Rec Studio"], "tutorial": [{"title": "Step Inside the Soundbox", "body": "Tap Enter the Soundbox and swipe directly across the 4 illuminated strings on the canvas to play live harmonic phrases."}, {"title": "4 Procedural Acoustic Wood Rooms", "body": "Open Rooms & Master to morph between Inside the Soundbox, Luthier's Cedar Workshop, Stradivari Recital Hall, and Alpine Spruce Forest."}]}], "games": [{"id": "aether", "num": "G1", "title": "AETHER", "subtitle": "3D Hyperspace Tunnel Flight · Multi-Level · Turbo Starry Dust", "category": "3D Flight Game", "file": "game-aether.html", "visualTheme": "aether", "standalone": true, "featured": true, "badge": "TOP SPOT · Multi-Level · Turbo Dust", "bpm": "Adaptive", "accent": "#22d3ee", "accentSecondary": "#a855f7", "description": "Rebuilt from the ground up with instant Frame-0 cosmic visuals, spring-inertia 3D flight physics, 8+ evolving tunnel levels, hyperspace Starry Dust in Turbo Mode, VEXORA™ v0.021 multi-genre rhythms, and Sitewide High Scoring.", "tags": ["Top Spot", "Multi-Level", "Turbo Starry Dust", "Sitewide High Scores", "VEXORA™ .021"], "tutorial": [{"title": "Instant 3D Flight & Spring Physics", "body": "Drag anywhere on screen (or use WASD / Arrow keys) to bank your 3D Delta Craft with responsive momentum. Thread luminous Harmonic Rings and ride Energy Ribbons to stack multipliers up to x16."}, {"title": "Turbo Mode & Starry Dust", "body": "Hold TURBO (or Shift) to ignite hyperspace Starry Dust, widen your 3D FOV, and double your score rate. Skim past crystalline barriers for GRAZE bonuses, or fire Phase Drop (Space / double-tap) at 100% charge."}, {"title": "Multi-Level Progression & Sitewide Scores", "body": "Clear score thresholds to warp into new Sectors with evolving tunnel geometry, fresh LUMAVEX™ v0.021 palettes, and dynamic VEXORA™ v0.021 rhythms. Every run posts to the Sitewide PRIOVEX Leaderboard."}]}, {"id": "nullspace", "num": "G2", "title": "NULLSPACE", "subtitle": "3D Vector Void & Gravity-Slingshot Survival", "category": "Void Strategy Game", "file": "game-nullspace.html", "visualTheme": "nullspace", "standalone": true, "featured": true, "badge": "Gravity Void · Multi-Level · Scores", "bpm": "Adaptive", "accent": "#a855f7", "accentSecondary": "#38bdf8", "description": "Enter an algorithmic vector void. Tap or hold to place gravitational Singularity Wells that bend incoming Void Pulses into golden Harmonic Anchors, chain multi-kill slingshots, and survive escalating waves.", "tags": ["Gravity Physics", "Multi-Level", "Sitewide High Scores", "VEXORA™ .021"], "tutorial": [{"title": "Bend Gravity in the Void", "body": "Hold anywhere on the canvas to open a Gravity Well that curves Void Pulses away from your Core and slingshots them into golden targets."}, {"title": "Detonate Collapse Waves", "body": "Release a charged well or tap Collapse (Space) at 100% energy to clear the void and boost your wave multiplier."}]}, {"id": "pulse-drift", "num": "G3", "title": "PULSE DRIFT", "subtitle": "Tactile Harmonic Reflex Game · VEXORA™ + LUMAVEX™", "category": "Reflex Arcade Game", "file": "game-pulse-drift.html", "visualTheme": "pulsedrift", "standalone": true, "featured": true, "badge": "Harmonic Reflex · Turbo Dust · Scores", "bpm": "Adaptive", "accent": "#38bdf8", "accentSecondary": "#f5a642", "description": "Guide your Resonance Core with direct touch, mouse, or keys to chain harmonic orbs, weave past Fracture Shards, and fire Phase Bursts inside a brand-new randomized LUMAVEX™ visual world and VEXORA™ scale every run.", "tags": ["Tactile Reflex", "Turbo Starry Dust", "Sitewide High Scores", "VEXORA™ .021"], "tutorial": [{"title": "Every Run Rolls a Unique World", "body": "Generates a fresh LUMAVEX™ visual genome and VEXORA™ scale on every launch. Tap '↻ Seed' anytime to reroll."}, {"title": "Chain Orbs & Fire Phase Bursts", "body": "Drag anywhere to steer, chain orbs up to x12 combo, and tap Phase Burst (or Space / double-tap) at 100% charge."}]}], "topSpot": "aether"};

  const PATHNAME = window.location.pathname || "";
  const IS_GAMES_SUB = /\/games\//i.test(PATHNAME);
  const IS_PG_SUB = /\/playground\//i.test(PATHNAME);
  const IS_GAME_FLAT = /\/game-[a-z0-9-]+\.html$/i.test(PATHNAME) || /pulse-drift\.html$/i.test(PATHNAME);
  const IS_PG_FLAT = /\/pg-[a-z0-9-]+\.html$/i.test(PATHNAME);
  const IS_SUBDIR = IS_GAMES_SUB || IS_PG_SUB;
  const BASE = IS_SUBDIR ? ".." : ".";
  const LOGO_WIDE_SRC = BASE + "/priovex-logo-wide.webp";
  const LOGO_ICON_SRC = BASE + "/priovex-icon.webp";
  const FAVICON_SRC = BASE + "/favicon.png";
  const HOME_HREF = BASE + "/index.html";
  const EXIT_HREF = (IS_GAMES_SUB || IS_GAME_FLAT) ? (BASE + "/games.html") : ((IS_PG_SUB || IS_PG_FLAT) ? (BASE + "/playground.html") : (BASE + "/index.html"));

  const wideLogoImg = new Image();
  wideLogoImg.src = LOGO_WIDE_SRC;

  // ==========================================================================
  // SITEWIDE HIGH SCORING & ARCADE LEADERBOARD (ALL CURRENT & FUTURE GAMES)
  // ==========================================================================
  window.PRIOVEX_SCORES = (function () {
    const STORE_KEY = "pvx_sitewide_scores_v1";
    const LEGACY_KEYS = {
      aether: "pvx_aether_v1",
      nullspace: "pvx_nullspace_v1",
      "pulse-drift": "pvx_pulse_drift_v1"
    };

    function loadStore() {
      let data = { player: "PILOT", games: {} };
      try {
        const raw = localStorage.getItem(STORE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === "object") {
            data.player = String(parsed.player || "PILOT").slice(0, 14).toUpperCase();
            data.games = (parsed.games && typeof parsed.games === "object") ? parsed.games : {};
          }
        }
      } catch (e) {}
      // Seamless one-time migration from legacy per-game keys
      Object.keys(LEGACY_KEYS).forEach((gid) => {
        try {
          const old = JSON.parse(localStorage.getItem(LEGACY_KEYS[gid]) || "null");
          if (old && Number(old.bestScore) > 0 && (!data.games[gid] || !data.games[gid].best)) {
            const sc = Math.round(Number(old.bestScore));
            data.games[gid] = {
              best: sc,
              runs: [{ score: sc, level: Number(old.bestWave) || 1, combo: Number(old.bestCombo) || 1, player: data.player, seed: "LEGACY", ts: Date.now() }]
            };
          }
        } catch (e) {}
      });
      return data;
    }

    function saveStore(data) {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) {}
    }

    function getPlayer() { return loadStore().player || "PILOT"; }

    function setPlayer(name) {
      const clean = String(name || "PILOT").replace(/[^A-Za-z0-9_\- ]/g, "").trim().slice(0, 14).toUpperCase() || "PILOT";
      const d = loadStore();
      d.player = clean;
      saveStore(d);
      return clean;
    }

    function getBest(gameId) {
      const d = loadStore();
      return (d.games[gameId] && Number(d.games[gameId].best)) || 0;
    }

    function getRuns(gameId) {
      const d = loadStore();
      return (d.games[gameId] && Array.isArray(d.games[gameId].runs)) ? d.games[gameId].runs : [];
    }

    function getSitewideTotal() {
      const d = loadStore();
      return Object.keys(d.games).reduce((acc, k) => acc + (Number(d.games[k].best) || 0), 0);
    }

    function submit(gameId, score, meta) {
      const sc = Math.max(0, Math.round(Number(score) || 0));
      if (!gameId || sc <= 0) return { isNewBest: false, best: getBest(gameId), rank: 0 };
      const d = loadStore();
      if (!d.games[gameId]) d.games[gameId] = { best: 0, runs: [] };
      const entry = d.games[gameId];
      const isNewBest = sc > (Number(entry.best) || 0);
      if (isNewBest) entry.best = sc;
      const run = {
        score: sc,
        level: Math.max(1, Math.round(Number(meta && meta.level) || 1)),
        combo: Math.max(1, Math.round(Number(meta && meta.combo) || 1)),
        player: d.player || "PILOT",
        seed: String((meta && meta.seed) || "").slice(0, 14),
        ts: Date.now()
      };
      entry.runs = Array.isArray(entry.runs) ? entry.runs : [];
      entry.runs.push(run);
      entry.runs.sort((a, b) => b.score - a.score);
      if (entry.runs.length > 10) entry.runs = entry.runs.slice(0, 10);
      saveStore(d);
      // Mirror to legacy key if applicable
      if (LEGACY_KEYS[gameId]) {
        try { localStorage.setItem(LEGACY_KEYS[gameId], JSON.stringify({ bestScore: entry.best })); } catch (e) {}
      }
      const rank = entry.runs.findIndex((r) => r.ts === run.ts) + 1;
      document.dispatchEvent(new CustomEvent("priovex:score", { detail: { gameId, score: sc, best: entry.best, isNewBest, rank, sitewideTotal: getSitewideTotal() } }));
      return { isNewBest, best: entry.best, rank, sitewideTotal: getSitewideTotal() };
    }

    let modal = null;
    let activeTab = "all";

    function renderModalBody() {
      if (!modal) return;
      const d = loadStore();
      const total = getSitewideTotal();
      const catalogGames = (FALLBACK_REGISTRY.games || []).map((g) => ({ id: g.id, title: g.title, file: g.file }));
      Object.keys(d.games).forEach((gid) => {
        if (!catalogGames.some((c) => c.id === gid)) catalogGames.push({ id: gid, title: gid.toUpperCase(), file: "games.html" });
      });

      const totEl = modal.querySelector("#pvxScTotal");
      if (totEl) totEl.textContent = total.toLocaleString();
      const pInp = modal.querySelector("#pvxScPlayer");
      if (pInp && document.activeElement !== pInp) pInp.value = d.player || "PILOT";

      const tabsEl = modal.querySelector("#pvxScTabs");
      tabsEl.innerHTML = `<button type="button" class="vx-p-btn${activeTab === "all" ? " active" : ""}" data-sct="all">Sitewide Top</button>` +
        catalogGames.map((g) => `<button type="button" class="vx-p-btn${activeTab === g.id ? " active" : ""}" data-sct="${escHtml(g.id)}">${escHtml(g.title)}</button>`).join("");
      tabsEl.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => { activeTab = b.getAttribute("data-sct"); renderModalBody(); });
      });

      const listEl = modal.querySelector("#pvxScList");
      let rows = [];
      if (activeTab === "all") {
        catalogGames.forEach((g) => {
          const runs = (d.games[g.id] && d.games[g.id].runs) || [];
          runs.forEach((r) => rows.push({ ...r, gameTitle: g.title, gameId: g.id }));
        });
        rows.sort((a, b) => b.score - a.score);
        rows = rows.slice(0, 12);
      } else {
        const gObj = catalogGames.find((c) => c.id === activeTab);
        const runs = (d.games[activeTab] && d.games[activeTab].runs) || [];
        rows = runs.map((r) => ({ ...r, gameTitle: gObj ? gObj.title : activeTab.toUpperCase(), gameId: activeTab }));
      }

      if (!rows.length) {
        listEl.innerHTML = `<div style="padding:20px;text-align:center;color:#94a3b8;font-size:12.5px;">No runs recorded yet. Launch Aether, Nullspace, or Pulse Drift to set the first PRIOVEX record!</div>`;
        return;
      }
      listEl.innerHTML = rows.map((r, i) => `
        <div style="display:grid;grid-template-columns:28px 1.2fr 0.9fr 0.7fr auto;align-items:center;gap:8px;padding:7px 10px;border-radius:10px;background:${i===0?"rgba(245,166,66,0.14)":"rgba(255,255,255,0.035)"};border:1px solid ${i===0?"rgba(245,166,66,0.45)":"rgba(255,255,255,0.07)"};font-family:ui-monospace,monospace;font-size:11px;">
          <strong style="color:${i===0?"#f5a642":(i===1?"#e2e8f0":(i===2?"#fb923c":"#64748b"))};">#${i + 1}</strong>
          <span style="color:#fff;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(r.player)} <small style="color:#7dd3fc;font-weight:600;">${escHtml(r.gameTitle)}</small></span>
          <span style="color:#c084fc;">LVL ${r.level || 1} &middot; x${r.combo || 1}</span>
          <span style="color:#94a3b8;font-size:10px;">${escHtml(r.seed || "—")}</span>
          <strong style="color:#34d399;text-align:right;font-size:12.5px;">${Number(r.score).toLocaleString()}</strong>
        </div>`).join("");
    }

    function openLeaderboard(gameId) {
      activeTab = gameId || "all";
      if (!modal) {
        modal = document.createElement("div");
        modal.id = "pvxScoresBackdrop";
        modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
        modal.style.cssText = "position:fixed;inset:0;z-index:100007;background:rgba(2,6,14,0.86);display:none;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;";
        modal.innerHTML = `
          <div class="vx-card" style="border-color:rgba(245,166,66,0.48);">
            <div style="padding:14px 18px;background:linear-gradient(135deg,rgba(245,166,66,0.16),rgba(56,189,248,0.10));border-bottom:1px solid rgba(245,166,66,0.26);display:flex;align-items:center;justify-content:space-between;gap:10px;">
              <div>
                <div style="font-family:ui-monospace,monospace;font-size:10px;color:#f5a642;font-weight:800;letter-spacing:0.12em;">SITEWIDE ARCADE LEADERBOARD</div>
                <strong style="font-size:18px;letter-spacing:0.06em;">&#127942; PRIOVEX HIGH SCORES</strong>
              </div>
              <button type="button" class="vx-close" id="pvxScClose">✕ Close</button>
            </div>
            <div class="vx-body">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.035);border:1px solid rgba(255,255,255,0.08);">
                <div>
                  <span style="display:block;font-size:10px;color:#94a3b8;font-family:ui-monospace,monospace;">COMBINED ARCADE TOTAL</span>
                  <strong id="pvxScTotal" style="font-family:ui-monospace,monospace;font-size:20px;color:#f5a642;">0</strong>
                </div>
                <div style="display:flex;align-items:center;gap:6px;">
                  <label for="pvxScPlayer" style="font-size:10.5px;color:#94a3b8;">TAG:</label>
                  <input id="pvxScPlayer" type="text" maxlength="14" style="width:110px;padding:5px 8px;border-radius:8px;border:1px solid rgba(56,189,248,0.4);background:#050811;color:#fff;font-family:ui-monospace,monospace;font-size:11.5px;font-weight:800;text-transform:uppercase;" />
                </div>
              </div>
              <div class="vx-pillars-bar" id="pvxScTabs"></div>
              <div id="pvxScList" style="display:flex;flex-direction:column;gap:6px;max-height:260px;overflow-y:auto;"></div>
              <div class="vx-foot-actions">
                <a href="${BASE}/game-aether.html" class="vx-launch-btn" style="background:linear-gradient(135deg,#f5a642,#38bdf8);color:#04101d;">&#9654; Play Aether</a>
                <a href="${BASE}/games.html" class="vx-roll-btn">All Games &rarr;</a>
              </div>
            </div>
          </div>`;
        document.body.appendChild(modal);
        const close = () => { modal.style.display = "none"; };
        modal.querySelector("#pvxScClose").addEventListener("click", close);
        modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
        modal.querySelector("#pvxScPlayer").addEventListener("change", (e) => { setPlayer(e.target.value); renderModalBody(); });
        window.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.style.display === "flex") close(); });
      }
      renderModalBody();
      modal.style.display = "flex";
    }

    return { submit, getBest, getRuns, getSitewideTotal, getPlayer, setPlayer, openLeaderboard };
  })();

  // ==========================================================================
  // SMART PLATFORM & ECOSYSTEM LANGUAGE ENGINE (NATIVE /cdn-cgi/trace IP + 10 LANGS)
  // ==========================================================================
  window.PRIOVEX_I18N = (function () {
    const LANGS = [
      { code: "en", label: "EN", name: "English" }, { code: "th", label: "TH", name: "ไทย" },
      { code: "es", label: "ES", name: "Español" }, { code: "ja", label: "JA", name: "日本語" },
      { code: "ko", label: "KO", name: "한국어" }, { code: "fr", label: "FR", name: "Français" },
      { code: "de", label: "DE", name: "Deutsch" }, { code: "pt", label: "PT", name: "Português" },
      { code: "zh", label: "ZH", name: "中文" }, { code: "id", label: "ID", name: "Bahasa" }
    ];
    const CODES = LANGS.map((l) => l.code);
    const DICT = {
      en: { nav_home:"Home", nav_studios:"Studios", nav_games:"Games", nav_pg:"Playground", nav_all:"All Apps", nav_scores:"High Scores", btn_full:"Full", btn_exit:"Exit", btn_guide:"Guide", btn_audio_on:"Audio: ON", btn_audio_off:"Audio: OFF", btn_play:"Play", btn_stop:"Stop", btn_seed:"Seed", btn_rec:"Rec", btn_done:"Done", btn_close:"Close", hp_note:"Best with headphones", sec_studios:"Flagship Studios", sec_games:"PRIOVEX Games Arcade", sec_pg:"Sound Playground", cta_aether:"Play Aether (Top Spot)", cta_velvet:"Velvet Voltage", cta_games:"Games Arcade", cta_pg:"Sound Playground", lbl_score:"SCORE", lbl_combo:"COMBO", lbl_best:"BEST", lbl_wave:"WAVE", lbl_level:"LVL", lbl_privacy:"Privacy", lbl_legal:"Legal & IP", btn_start:"Start" },
      th: { nav_home:"หน้าหลัก", nav_studios:"สตูดิโอ", nav_games:"เกม", nav_pg:"เพลย์กราวด์", nav_all:"แอปทั้งหมด", nav_scores:"คะแนนสูงสุด", btn_full:"เต็มจอ", btn_exit:"ออก", btn_guide:"คู่มือ", btn_audio_on:"เสียง: เปิด", btn_audio_off:"เสียง: ปิด", btn_play:"เล่น", btn_stop:"หยุด", btn_seed:"สุ่ม", btn_rec:"บันทึก", btn_done:"เสร็จ", btn_close:"ปิด", hp_note:"แนะนำให้ใส่หูฟัง", sec_studios:"สตูดิโอเรือธง", sec_games:"PRIOVEX เกมอาร์เคด", sec_pg:"ซาวด์เพลย์กราวด์", cta_aether:"เล่น Aether (อันดับ 1)", cta_velvet:"Velvet Voltage", cta_games:"เกมอาร์เคด", cta_pg:"ซาวด์เพลย์กราวด์", lbl_score:"คะแนน", lbl_combo:"คอมโบ", lbl_best:"สูงสุด", lbl_wave:"เวฟ", lbl_level:"เลเวล", lbl_privacy:"ความเป็นส่วนตัว", lbl_legal:"กฎหมาย", btn_start:"เริ่ม" },
      es: { nav_home:"Inicio", nav_studios:"Estudios", nav_games:"Juegos", nav_pg:"Laboratorio", nav_all:"Todas", nav_scores:"Récords", btn_full:"Pantalla", btn_exit:"Salir", btn_guide:"Guía", btn_audio_on:"Audio: ON", btn_audio_off:"Audio: OFF", btn_play:"Play", btn_stop:"Parar", btn_seed:"Semilla", btn_rec:"Grabar", btn_done:"Listo", btn_close:"Cerrar", hp_note:"Mejor con auriculares", sec_studios:"Estudios Principales", sec_games:"PRIOVEX Juegos", sec_pg:"Laboratorio Sonoro", cta_aether:"Jugar Aether (#1)", cta_velvet:"Velvet Voltage", cta_games:"Juegos", cta_pg:"Laboratorio", lbl_score:"PUNTOS", lbl_combo:"COMBO", lbl_best:"RÉCORD", lbl_wave:"OLEADA", lbl_level:"NIVEL", lbl_privacy:"Privacidad", lbl_legal:"Legal e IP", btn_start:"Iniciar" },
      ja: { nav_home:"ホーム", nav_studios:"スタジオ", nav_games:"ゲーム", nav_pg:"サウンド", nav_all:"全アプリ", nav_scores:"ハイスコア", btn_full:"全画面", btn_exit:"終了", btn_guide:"ガイド", btn_audio_on:"音声: ON", btn_audio_off:"音声: OFF", btn_play:"再生", btn_stop:"停止", btn_seed:"シード", btn_rec:"録音", btn_done:"完了", btn_close:"閉じる", hp_note:"ヘッドホン推奨", sec_studios:"フラッグシップ", sec_games:"PRIOVEX ゲーム", sec_pg:"サウンド", cta_aether:"Aether をプレイ", cta_velvet:"Velvet Voltage", cta_games:"ゲーム一覧", cta_pg:"サウンド", lbl_score:"スコア", lbl_combo:"コンボ", lbl_best:"ベスト", lbl_wave:"ウェーブ", lbl_level:"レベル", lbl_privacy:"プライバシー", lbl_legal:"法務・知財", btn_start:"スタート" },
      ko: { nav_home:"홈", nav_studios:"스튜디오", nav_games:"게임", nav_pg:"사운드", nav_all:"전체 앱", nav_scores:"최고 점수", btn_full:"전체화면", btn_exit:"나가기", btn_guide:"가이드", btn_audio_on:"오디오: ON", btn_audio_off:"오디오: OFF", btn_play:"재생", btn_stop:"정지", btn_seed:"시드", btn_rec:"녹화", btn_done:"완료", btn_close:"닫기", hp_note:"헤드폰 권장", sec_studios:"대표 스튜디오", sec_games:"PRIOVEX 게임", sec_pg:"사운드", cta_aether:"Aether 플레이", cta_velvet:"Velvet Voltage", cta_games:"게임 아케이드", cta_pg:"사운드", lbl_score:"점수", lbl_combo:"콤보", lbl_best:"최고", lbl_wave:"웨이브", lbl_level:"레벨", lbl_privacy:"개인정보", lbl_legal:"법률 및 IP", btn_start:"시작" },
      fr: { nav_home:"Accueil", nav_studios:"Studios", nav_games:"Jeux", nav_pg:"Labo Son", nav_all:"Toutes", nav_scores:"Scores", btn_full:"Plein écran", btn_exit:"Quitter", btn_guide:"Guide", btn_audio_on:"Audio: ON", btn_audio_off:"Audio: OFF", btn_play:"Lire", btn_stop:"Stop", btn_seed:"Graine", btn_rec:"Enreg.", btn_done:"Fini", btn_close:"Fermer", hp_note:"Idéal au casque", sec_studios:"Studios Phares", sec_games:"PRIOVEX Jeux", sec_pg:"Terrain Sonore", cta_aether:"Jouer à Aether", cta_velvet:"Velvet Voltage", cta_games:"Jeux", cta_pg:"Terrain Sonore", lbl_score:"SCORE", lbl_combo:"COMBO", lbl_best:"MEILLEUR", lbl_wave:"VAGUE", lbl_level:"NIV", lbl_privacy:"Confidentialité", lbl_legal:"Mentions", btn_start:"Démarrer" },
      de: { nav_home:"Start", nav_studios:"Studios", nav_games:"Spiele", nav_pg:"Klanglabor", nav_all:"Alle Apps", nav_scores:"Bestenliste", btn_full:"Vollbild", btn_exit:"Beenden", btn_guide:"Hilfe", btn_audio_on:"Audio: AN", btn_audio_off:"Audio: AUS", btn_play:"Start", btn_stop:"Stopp", btn_seed:"Seed", btn_rec:"Aufn.", btn_done:"Fertig", btn_close:"Schließen", hp_note:"Am besten mit Kopfhörern", sec_studios:"Flaggschiff-Studios", sec_games:"PRIOVEX Spiele", sec_pg:"Klanglabor", cta_aether:"Aether spielen", cta_velvet:"Velvet Voltage", cta_games:"Spiele", cta_pg:"Klanglabor", lbl_score:"PUNKTE", lbl_combo:"KOMBO", lbl_best:"BEST", lbl_wave:"WELLE", lbl_level:"LVL", lbl_privacy:"Datenschutz", lbl_legal:"Recht & IP", btn_start:"Starten" },
      pt: { nav_home:"Início", nav_studios:"Estúdios", nav_games:"Jogos", nav_pg:"Som Lab", nav_all:"Todos", nav_scores:"Recordes", btn_full:"Tela Cheia", btn_exit:"Sair", btn_guide:"Guia", btn_audio_on:"Áudio: ON", btn_audio_off:"Áudio: OFF", btn_play:"Tocar", btn_stop:"Parar", btn_seed:"Semente", btn_rec:"Gravar", btn_done:"Pronto", btn_close:"Fechar", hp_note:"Melhor com fones", sec_studios:"Estúdios Principais", sec_games:"PRIOVEX Jogos", sec_pg:"Sound Playground", cta_aether:"Jogar Aether", cta_velvet:"Velvet Voltage", cta_games:"Jogos", cta_pg:"Som Lab", lbl_score:"PONTOS", lbl_combo:"COMBO", lbl_best:"RECORDE", lbl_wave:"ONDA", lbl_level:"NVL", lbl_privacy:"Privacidade", lbl_legal:"Legal e IP", btn_start:"Iniciar" },
      zh: { nav_home:"首页", nav_studios:"工作室", nav_games:"游戏", nav_pg:"声音游乐场", nav_all:"全部应用", nav_scores:"排行榜", btn_full:"全屏", btn_exit:"退出", btn_guide:"指南", btn_audio_on:"音频: 开", btn_audio_off:"音频: 关", btn_play:"播放", btn_stop:"停止", btn_seed:"随机", btn_rec:"录制", btn_done:"完成", btn_close:"关闭", hp_note:"建议佩戴耳机", sec_studios:"旗舰工作室", sec_games:"PRIOVEX 游戏厅", sec_pg:"声音游乐场", cta_aether:"立即玩 Aether", cta_velvet:"Velvet Voltage", cta_games:"游戏厅", cta_pg:"声音游乐场", lbl_score:"得分", lbl_combo:"连击", lbl_best:"最高", lbl_wave:"波次", lbl_level:"关卡", lbl_privacy:"隐私", lbl_legal:"法律", btn_start:"开始" },
      id: { nav_home:"Beranda", nav_studios:"Studio", nav_games:"Game", nav_pg:"Taman Suara", nav_all:"Semua App", nav_scores:"Skor Tertinggi", btn_full:"Layar Penuh", btn_exit:"Keluar", btn_guide:"Panduan", btn_audio_on:"Audio: ON", btn_audio_off:"Audio: OFF", btn_play:"Mulai", btn_stop:"Stop", btn_seed:"Acak", btn_rec:"Rekam", btn_done:"Selesai", btn_close:"Tutup", hp_note:"Lebih baik pakai headphone", sec_studios:"Studio Utama", sec_games:"PRIOVEX Game", sec_pg:"Taman Suara", cta_aether:"Main Aether", cta_velvet:"Velvet Voltage", cta_games:"Game", cta_pg:"Taman Suara", lbl_score:"SKOR", lbl_combo:"KOMBO", lbl_best:"TERBAIK", lbl_wave:"WAVE", lbl_level:"LVL", lbl_privacy:"Privasi", lbl_legal:"Hukum & IP", btn_start:"Mulai" }
    };
    const CTRL_MAP = {
      "PLAY":"btn_play", "▶ PLAY":"btn_play", "STOP":"btn_stop", "■ STOP":"btn_stop",
      "AUDIO ON":"btn_audio_on", "AUDIO: ON":"btn_audio_on", "AUDIO OFF":"btn_audio_off", "AUDIO: OFF":"btn_audio_off",
      "EXIT":"btn_exit", "✕ EXIT":"btn_exit", "FULL":"btn_full", "⛶ FULL":"btn_full",
      "GUIDE":"btn_guide", "? GUIDE":"btn_guide", "DONE":"btn_done", "CLOSE":"btn_close",
      "PRIVACY":"lbl_privacy", "LEGAL & IP":"lbl_legal", "HIGH SCORES":"nav_scores", "🏆 SCORES":"nav_scores"
    };
    let currentLang = "en", detectedCountry = "";
    function t(key, fb) { const p = DICT[currentLang] || DICT.en; return p[key] || DICT.en[key] || fb || key; }
    function syncLinks() {
      document.querySelectorAll("a[href]").forEach((a) => {
        const raw = a.getAttribute("href");
        if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("javascript:")) return;
        const isInt = raw.startsWith("./") || raw.startsWith("../") || raw.startsWith("/"), isEco = /markets\.priovex\.app|labs\.priovex\.app/i.test(raw);
        if (!isInt && !isEco) return;
        try { const u = new URL(raw, window.location.href); if (currentLang === "en") u.searchParams.delete("lang"); else u.searchParams.set("lang", currentLang); a.setAttribute("href", isInt ? (u.pathname + u.search + u.hash) : u.toString()); } catch (e) {}
      });
    }
    function applyToDom() {
      document.documentElement.lang = currentLang;
      document.querySelectorAll("[data-i18n]").forEach((el) => { const k = el.getAttribute("data-i18n"); if (k) el.textContent = t(k, el.textContent); });
      document.querySelectorAll("button, .pvx-core-btn, .tab-pill, .nav-pill").forEach((el) => {
        if (el.hasAttribute("data-i18n") || el.querySelector("svg, input, select")) return;
        if (!el.dataset.pvxOrig) el.dataset.pvxOrig = (el.textContent || "").trim();
        const orig = el.dataset.pvxOrig, mk = CTRL_MAP[orig.toUpperCase().replace(/\s+/g, " ")];
        if (mk) {
          const pre = orig.startsWith("✕") ? "✕ " : (orig.startsWith("⛶") ? "⛶ " : (orig.startsWith("?") ? "? " : (orig.startsWith("🏆") ? "🏆 " : "")));
          const val = t(mk, orig);
          el.textContent = (pre && !val.startsWith(pre.trim())) ? (pre + val) : val;
        }
      });
      document.querySelectorAll(".pvx-lang-sel").forEach((s) => { if (s.value !== currentLang) s.value = currentLang; });
      syncLinks();
    }
    function setLang(code, persist) {
      const c = String(code || "en").toLowerCase().slice(0, 2);
      currentLang = CODES.includes(c) ? c : "en";
      if (persist) { try { localStorage.setItem("pvx_lang_v1", currentLang); } catch (e) {} }
      applyToDom();
      return currentLang;
    }
    function buildLangSelect() {
      const sel = document.createElement("select"); sel.className = "pvx-lang-sel"; sel.setAttribute("aria-label", "Language");
      LANGS.forEach((l) => { const o = document.createElement("option"); o.value = l.code; o.textContent = `🌐 ${l.label} · ${l.name}`; sel.appendChild(o); });
      sel.value = currentLang; sel.addEventListener("change", () => setLang(sel.value, true));
      return sel;
    }
    async function autoDetect() {
      try { const q = new URLSearchParams(window.location.search).get("lang"); if (q && CODES.includes(q.toLowerCase().slice(0, 2))) { setLang(q, true); return; } } catch (e) {}
      try { const sv = localStorage.getItem("pvx_lang_v1"); if (sv && CODES.includes(sv)) { setLang(sv, false); return; } } catch (e) {}
      const IP_MAP = { TH:"th", JP:"ja", KR:"ko", CN:"zh", TW:"zh", HK:"zh", ID:"id", ES:"es", MX:"es", AR:"es", CO:"es", CL:"es", PE:"es", FR:"fr", BE:"fr", DE:"de", AT:"de", CH:"de", BR:"pt", PT:"pt" };
      try {
        const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        const tid = ctrl ? setTimeout(() => ctrl.abort(), 1400) : null;
        const res = await fetch("/cdn-cgi/trace", { cache: "no-store", signal: ctrl ? ctrl.signal : undefined });
        if (tid) clearTimeout(tid);
        if (res.ok) { const txt = await res.text(), m = txt.match(/^loc=([A-Z]{2})/m); if (m && m[1]) { detectedCountry = m[1]; if (IP_MAP[detectedCountry]) { setLang(IP_MAP[detectedCountry], false); return; } } }
      } catch (e) {}
      try { const nav = ((navigator.languages && navigator.languages[0]) || navigator.language || "en").toLowerCase().slice(0, 2); if (CODES.includes(nav)) { setLang(nav, false); return; } } catch (e) {}
      setLang("en", false);
    }
    return { LANGS, t, getLang: () => currentLang, setLang, applyToDom, buildLangSelect, autoDetect };
  })();

  function exitToHub(targetHref) {
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {}); else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen(); } catch (e) {}
    const dest = targetHref || EXIT_HREF, lang = window.PRIOVEX_I18N ? window.PRIOVEX_I18N.getLang() : "en";
    window.location.href = (lang && lang !== "en" && !dest.includes("lang=")) ? (dest + (dest.includes("?") ? "&" : "?") + "lang=" + lang) : dest;
  }
  window.PRIOVEX_EXIT = exitToHub;

  function hydrateBrandAssets() {
    let fav = document.querySelector('link[rel="icon"]');
    if (!fav) { fav = document.createElement("link"); fav.rel = "icon"; document.head.appendChild(fav); }
    fav.type = "image/png"; fav.href = FAVICON_SRC;
    document.querySelectorAll('img[data-pvx-logo="wide"]').forEach((img) => { img.decoding = "async"; if (!img.getAttribute("src")) img.src = LOGO_WIDE_SRC; if (!img.alt) img.alt = "PRIOVEX | LABS"; });
    document.querySelectorAll('img[data-pvx-logo="icon"]').forEach((img) => { img.decoding = "async"; if (!img.getAttribute("src")) img.src = LOGO_ICON_SRC; if (!img.alt) img.alt = "PRIOVEX | LABS"; });
    document.querySelectorAll("a[data-pvx-brand-url]").forEach((a) => { a.href = HOME_HREF; });
  }

  function injectCoreStyles() {
    if (document.getElementById("pvx-core-styles")) return;
    const style = document.createElement("style"); style.id = "pvx-core-styles";
    style.textContent = `
      button, a, [role="button"], .studio-card, .pg-card, .game-card, .monkey-stage-card { touch-action: manipulation; }
      .pvx-tac-pressed { transform: scale(0.972) !important; filter: brightness(1.08); }
      .pvx-official-logo-wide { height: 24px; width: auto; display: block; object-fit: contain; }
      .pvx-core-slot-group { display: inline-flex; align-items: center; gap: 5px; flex-wrap: nowrap; }
      .pvx-core-btn, .pvx-lang-sel {
        appearance: none; border: 1px solid rgba(56, 189, 248, 0.34); background: rgba(9, 17, 32, 0.94);
        color: #e2f3ff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 11px; font-weight: 700; height: 28px; padding: 0 9px; border-radius: 999px; cursor: pointer;
        text-decoration: none; display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; outline: none;
      }
      .pvx-lang-sel { padding: 0 8px; max-width: 96px; text-overflow: ellipsis; }
      .pvx-core-btn:hover, .pvx-lang-sel:hover { border-color: #38bdf8; background: rgba(16, 34, 62, 0.98); color: #fff; }
      .pvx-core-btn.pvx-exit-btn { border-color: rgba(251, 113, 133, 0.55); background: rgba(88, 16, 34, 0.88); color: #ffe4e6; }
      .pvx-core-btn.pvx-exit-btn:hover { background: #e11d48; border-color: #fda4af; color: #fff; }
      .pvx-core-btn.pvx-score-btn { border-color: rgba(245, 166, 66, 0.52); background: rgba(245, 166, 66, 0.14); color: #fde68a; }
      .pvx-core-floating-bar { position: fixed; top: max(8px, env(safe-area-inset-top)); right: 10px; z-index: 99990; display: inline-flex; align-items: center; gap: 5px; padding: 4px 6px; border-radius: 999px; background: rgba(6, 12, 24, 0.94); border: 1px solid rgba(56, 189, 248, 0.34); }
      @media (max-width: 720px) { .pvx-core-btn, .pvx-lang-sel { height: 26px; padding: 0 7px; font-size: 10.5px; } .pvx-lang-sel { max-width: 68px; } }
      #pvxTutorialBackdrop, #pvxVexoraBackdrop, #pvxLumavexBackdrop { position: fixed; inset: 0; z-index: 100005; background: rgba(2, 6, 14, 0.86); display: none; align-items: center; justify-content: center; padding: 16px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
      #pvxTutorialBackdrop.open, #pvxVexoraBackdrop.open, #pvxLumavexBackdrop.open { display: flex; }
      .pvx-tut-card { width: min(460px, 100%); background: linear-gradient(155deg, #0d1628 0%, #070c17 100%); border: 1px solid rgba(56, 189, 248, 0.38); border-radius: 18px; padding: 20px; color: #eaf6ff; }
      .pvx-tut-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
      .pvx-tut-brand img { height: 22px; width: auto; display: block; }
      .pvx-tut-step-badge { font-size: 0.7rem; font-weight: 700; color: #94a3b8; background: rgba(56, 189, 248, 0.12); border: 1px solid rgba(56, 189, 248, 0.24); padding: 3px 9px; border-radius: 999px; }
      .pvx-tut-title { font-size: 1.1rem; font-weight: 800; margin-bottom: 8px; }
      .pvx-tut-body { font-size: 0.88rem; line-height: 1.54; color: #cbd5e1; margin-bottom: 16px; }
      .pvx-tut-dots { display: flex; gap: 6px; margin-bottom: 16px; }
      .pvx-tut-dot { height: 4px; flex: 1; border-radius: 4px; background: rgba(148, 163, 184, 0.22); }
      .pvx-tut-dot.active { background: #38bdf8; }
      .pvx-tut-actions { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .pvx-tut-btn { appearance: none; border: 1px solid rgba(148, 163, 184, 0.26); background: rgba(15, 23, 42, 0.92); color: #e2e8f0; padding: 7px 14px; border-radius: 999px; font-size: 0.8rem; font-weight: 700; cursor: pointer; }
      .pvx-tut-btn.primary { background: linear-gradient(135deg, #1d9bf0, #0ea5e9); border-color: #38bdf8; color: #fff; }
      .pvx-tut-btn:disabled { opacity: 0.35; cursor: not-allowed; }
      .vexora-badge-pill, .lumavex-badge-pill { display: inline-flex; align-items: center; gap: 6px; padding: 4px 6px 4px 10px; border-radius: 999px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; user-select: none; white-space: nowrap; }
      .vexora-badge-pill { background: rgba(14, 22, 40, 0.95); border: 1px solid rgba(56, 189, 248, 0.44); color: #e2f3ff; }
      .vexora-badge-pill .vx-kicker { color: #8ea6bf; font-weight: 700; font-size: 9px; }
      .vexora-badge-pill .vx-name { background: linear-gradient(90deg, #e8b86d 0%, #38bdf8 60%, #a855f7 100%); -webkit-background-clip: text; background-clip: text; color: transparent; font-weight: 900; }
      .vexora-q-btn, .lumavex-q-btn { display: inline-flex; align-items: center; justify-content: center; width: 18px; height: 18px; border-radius: 50%; font-family: ui-monospace, monospace; font-size: 10.5px; font-weight: 900; line-height: 1; flex-shrink: 0; }
      .vexora-q-btn { border: 1px solid rgba(56, 189, 248, 0.6); background: rgba(56, 189, 248, 0.18); color: #7dd3fc; }
      .lumavex-badge-pill { background: rgba(20, 14, 38, 0.95); border: 1px solid rgba(192, 132, 252, 0.48); color: #f3e8ff; }
      .lumavex-badge-pill .lx-kicker { color: #a5b4fc; font-weight: 700; font-size: 9px; }
      .lumavex-badge-pill .lx-name { background: linear-gradient(90deg, #f472b6 0%, #c084fc 48%, #38bdf8 100%); -webkit-background-clip: text; background-clip: text; color: transparent; font-weight: 900; }
      .lumavex-q-btn { border: 1px solid rgba(192, 132, 252, 0.65); background: rgba(192, 132, 252, 0.20); color: #e9d5ff; }
      .vx-card { width: min(550px, 100%); max-height: 90dvh; overflow-y: auto; background: linear-gradient(160deg, #0d1629 0%, #060a14 100%); border: 1px solid rgba(56, 189, 248, 0.42); border-radius: 20px; box-shadow: 0 28px 72px rgba(0, 0, 0, 0.78); color: #eef6ff; overflow: hidden; display: flex; flex-direction: column; }
      .vx-stage-wrap { position: relative; height: 132px; background: #040710; border-bottom: 1px solid rgba(56, 189, 248, 0.22); overflow: hidden; flex-shrink: 0; }
      .vx-stage-wrap canvas { width: 100%; height: 100%; display: block; }
      .vx-stage-hud { position: absolute; inset: 0; padding: 12px 16px; display: flex; flex-direction: column; justify-content: space-between; background: linear-gradient(180deg, rgba(4, 7, 16, 0.35), rgba(6, 10, 20, 0.86)); }
      .vx-top-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .vx-chip { display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px; background: rgba(5, 10, 20, 0.84); border: 1px solid rgba(56, 189, 248, 0.42); font-family: ui-monospace, monospace; font-size: 10px; font-weight: 800; color: #7dd3fc; }
      .vx-close { appearance: none; border: 1px solid rgba(148, 163, 184, 0.3); background: rgba(10, 16, 30, 0.9); color: #e2e8f0; border-radius: 999px; padding: 4px 12px; font-size: 11.5px; font-weight: 700; cursor: pointer; }
      .vx-title-row { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .vx-title-row h3 { margin: 0; font-size: 21px; font-weight: 900; letter-spacing: 0.12em; background: linear-gradient(90deg, #fff5e6 0%, #e8b86d 42%, #38bdf8 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
      .vx-seed-readout { font-family: ui-monospace, monospace; font-size: 10.5px; color: #e8b86d; font-weight: 700; }
      .vx-body { padding: 15px 18px 18px; display: flex; flex-direction: column; gap: 12px; overflow-y: auto; }
      .vx-lead { font-size: 13px; line-height: 1.54; color: #cbd5e1; margin: 0; }
      .vx-pillars-bar { display: flex; gap: 5px; flex-wrap: wrap; }
      .vx-p-btn { appearance: none; border: 1px solid rgba(148, 163, 184, 0.22); background: rgba(255, 255, 255, 0.03); color: #94a3b8; border-radius: 999px; padding: 5px 10px; font-size: 11px; font-weight: 700; cursor: pointer; }
      .vx-p-btn.active { background: rgba(56, 189, 248, 0.18); border-color: #38bdf8; color: #fff; }
      .vx-detail-box { padding: 12px 13px; border-radius: 13px; background: rgba(255, 255, 255, 0.035); border: 1px solid rgba(56, 189, 248, 0.22); }
      .vx-detail-box strong { display: block; font-size: 13px; color: #f8fafc; margin-bottom: 4px; }
      .vx-detail-box p { margin: 0; font-size: 12.2px; line-height: 1.52; color: #b7c7d9; }
      .vx-spec-tag { display: inline-block; margin-top: 7px; font-family: ui-monospace, monospace; font-size: 10px; color: #38bdf8; background: rgba(56, 189, 248, 0.10); border: 1px solid rgba(56, 189, 248, 0.28); padding: 2px 8px; border-radius: 6px; }
      .lx-dna-strip { display: flex; flex-wrap: wrap; gap: 5px; font-family: ui-monospace, monospace; font-size: 9.5px; }
      .lx-dna-chip { padding: 3px 8px; border-radius: 6px; background: rgba(192, 132, 252, 0.12); border: 1px solid rgba(192, 132, 252, 0.30); color: #e9d5ff; font-weight: 700; }
      .vx-foot-actions { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .vx-roll-btn { appearance: none; border: 1px solid rgba(232, 184, 109, 0.55); background: rgba(232, 184, 109, 0.14); color: #fce5b8; border-radius: 999px; padding: 8px 14px; font-size: 12px; font-weight: 700; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; }
      .vx-launch-btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 999px; background: linear-gradient(135deg, #38bdf8, #0ea5e9); color: #04101d; text-decoration: none; font-size: 12px; font-weight: 800; }
      .vx-ip-line { font-size: 10px; color: #64748b; border-top: 1px solid rgba(148, 163, 184, 0.12); padding-top: 9px; }
    `;
    document.head.appendChild(style);
  }

  // HD Capture & Export Engine
  function formatStamp() { const d = new Date(), p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`; }
  function downloadBlob(blob, filename) { const url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 600); }
  function encodeWav24(cL, cR, sr) {
    let total = 0; for (let i = 0; i < cL.length; i++) total += cL[i].length;
    const ba = 6, ds = total * ba, buf = new ArrayBuffer(44 + ds), v = new DataView(buf);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, "RIFF"); v.setUint32(4, 36 + ds, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * ba, true); v.setUint16(32, ba, true); v.setUint16(34, 24, true); w(36, "data"); v.setUint32(40, ds, true);
    let off = 44;
    for (let c = 0; c < cL.length; c++) {
      const L = cL[c], R = cR[c] || L;
      for (let i = 0; i < L.length; i++) {
        let vL = Math.round(Math.max(-1, Math.min(1, L[i])) * 8388607), vR = Math.round(Math.max(-1, Math.min(1, R[i])) * 8388607);
        if (vL < 0) vL += 16777216; if (vR < 0) vR += 16777216;
        v.setUint8(off++, vL & 255); v.setUint8(off++, (vL >> 8) & 255); v.setUint8(off++, (vL >> 16) & 255);
        v.setUint8(off++, vR & 255); v.setUint8(off++, (vR >> 8) & 255); v.setUint8(off++, (vR >> 16) & 255);
      }
    }
    return new Blob([buf], { type: "audio/wav" });
  }
  function encodeWav32Float(cL, cR, sr) {
    let total = 0; for (let i = 0; i < cL.length; i++) total += cL[i].length;
    const ba = 8, ds = total * ba, buf = new ArrayBuffer(44 + ds), v = new DataView(buf);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    w(0, "RIFF"); v.setUint32(4, 36 + ds, true); w(8, "WAVE"); w(12, "fmt "); v.setUint32(16, 16, true); v.setUint16(20, 3, true); v.setUint16(22, 2, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * ba, true); v.setUint16(32, ba, true); v.setUint16(34, 32, true); w(36, "data"); v.setUint32(40, ds, true);
    let off = 44;
    for (let c = 0; c < cL.length; c++) { const L = cL[c], R = cR[c] || L; for (let i = 0; i < L.length; i++) { v.setFloat32(off, L[i], true); off += 4; v.setFloat32(off, R[i], true); off += 4; } }
    return new Blob([buf], { type: "audio/wav" });
  }
  function drawWatermark(ctx2d, width, height) {
    if (!ctx2d || !wideLogoImg.complete || !wideLogoImg.naturalWidth) return;
    const th = Math.max(20, Math.min(36, Math.round(height * 0.04))), tw = Math.round(th * (wideLogoImg.naturalWidth / wideLogoImg.naturalHeight)), pad = Math.max(12, Math.round(width * 0.018));
    ctx2d.save(); ctx2d.globalAlpha = 0.85; ctx2d.drawImage(wideLogoImg, width - tw - pad, height - th - pad, tw, th); ctx2d.restore();
  }
  function exportHdFrame(canvas, slug, onToast) {
    if (!canvas) return;
    try {
      const out = document.createElement("canvas"); out.width = canvas.width; out.height = canvas.height;
      const octx = out.getContext("2d"); octx.drawImage(canvas, 0, 0); drawWatermark(octx, out.width, out.height);
      if (out.toBlob) out.toBlob((b) => { if (b) { downloadBlob(b, `priovex-labs-${slug || "visual"}-${formatStamp()}-HD.png`); if (onToast) onToast("Exported HD PNG"); } }, "image/png", 1.0);
    } catch (e) {}
  }
  function createHdVideoRecorder(canvas, audioStream, slug, onToast, onStop, opts) {
    const videoOnly = !!(opts && opts.videoOnly), tracks = canvas.captureStream(60).getVideoTracks().slice();
    if (!videoOnly && audioStream) audioStream.getAudioTracks().forEach((t) => tracks.push(t));
    const combined = new MediaStream(tracks), cands = videoOnly ? ["video/mp4;codecs=avc1", "video/webm;codecs=vp9", "video/webm"] : ["video/mp4;codecs=avc1,mp4a.40.2", "video/webm;codecs=vp9,opus", "video/webm"];
    const mime = (typeof MediaRecorder !== "undefined" && cands.find((m) => MediaRecorder.isTypeSupported(m))) || "";
    const rec = mime ? new MediaRecorder(combined, videoOnly ? { mimeType: mime, videoBitsPerSecond: 16000000 } : { mimeType: mime, videoBitsPerSecond: 16000000, audioBitsPerSecond: 320000 }) : new MediaRecorder(combined);
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
    rec.onstop = () => { const ext = (rec.mimeType || mime).includes("mp4") ? "mp4" : "webm"; const b = new Blob(chunks, { type: rec.mimeType || mime || "video/webm" }); downloadBlob(b, `priovex-labs-${slug || "app"}-${formatStamp()}.${ext}`); if (onToast) onToast("Exported HD Video"); if (onStop) onStop(b); };
    rec.start(250); return rec;
  }
  window.PRIOVEX_MEDIA = { encodeWav24, encodeWav32Float, exportHdFrame, drawWatermark, createHdVideoRecorder, downloadBlob, formatStamp };

  // Universal Rec Studio Drawer
  window.PRIOVEX_REC_STUDIO = (function () {
    let drawer = null, backdrop = null, cfg = null, mode = "dual", logoStamp = true;
    let recording = false, startTime = 0, timerId = null, mediaRec = null, wavNode = null, wavSink = null;
    let wavL = [], wavR = [], lastBlob = null, lastExt = "webm";
    function shouldStamp() { return recording && logoStamp && (mode === "dual" || mode === "visual"); }
    function ensureDrawer() {
      if (drawer) return;
      backdrop = document.createElement("div"); backdrop.style.cssText = "position:fixed;inset:0;z-index:99996;background:rgba(2,6,14,0.68);display:none;";
      drawer = document.createElement("aside"); drawer.setAttribute("role", "dialog"); drawer.setAttribute("aria-modal", "true");
      drawer.style.cssText = "position:fixed;top:10px;right:10px;bottom:10px;z-index:99997;width:min(385px,calc(100vw - 20px));background:rgba(8,14,26,0.97);border:1px solid rgba(56,189,248,0.38);border-radius:20px;box-shadow:0 24px 64px rgba(0,0,0,0.75);color:#eaf6ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;display:none;flex-direction:column;overflow:hidden;";
      drawer.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid rgba(56,189,248,0.18);"><div><strong style="font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:#38bdf8;">Universal Rec Studio</strong><div style="font-size:11px;color:#8ea6bf;">Dual A+V · Lossless 24/32-bit WAV · Visual Only</div></div><button type="button" id="pvxRecClose" style="background:rgba(15,23,42,0.9);border:1px solid rgba(148,163,184,0.28);color:#e2e8f0;border-radius:999px;padding:5px 12px;font-size:12px;font-weight:700;cursor:pointer;">Done</button></div><div style="flex:1;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:12px;"><div style="background:rgba(255,255,255,0.035);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px;"><div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;color:#38bdf8;"><span>CAPTURE MODE</span><strong id="pvxRecTimer" style="font-family:ui-monospace,monospace;color:#fff;">00:00</strong></div><div id="pvxRecModes" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;"><button type="button" data-rm="dual" style="padding:8px;border-radius:10px;border:1px solid #38bdf8;background:rgba(56,189,248,0.18);color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;">Dual A+V (60fps)</button><button type="button" data-rm="visual" style="padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);color:#cbd5e1;font-size:11.5px;font-weight:700;cursor:pointer;">Visual Only</button><button type="button" data-rm="wav24" style="padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);color:#cbd5e1;font-size:11.5px;font-weight:700;cursor:pointer;">24-bit WAV</button><button type="button" data-rm="wav32" style="padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);color:#cbd5e1;font-size:11.5px;font-weight:700;cursor:pointer;">32-bit Float</button></div><button type="button" id="pvxRecStampBtn" style="padding:8px 10px;border-radius:10px;border:1px solid rgba(56,189,248,0.45);background:rgba(56,189,248,0.14);color:#e2f3ff;font-size:11.5px;font-weight:700;cursor:pointer;">PRIOVEX | LABS Stamp: ON</button><div style="display:grid;grid-template-columns:1.6fr 1fr;gap:7px;"><button type="button" id="pvxRecActionBtn" style="padding:11px;border-radius:11px;border:1px solid rgba(251,113,133,0.65);background:rgba(225,29,72,0.28);color:#fff;font-size:12px;font-weight:800;cursor:pointer;">&#9679; START REC</button><button type="button" id="pvxRecPngBtn" style="padding:11px;border-radius:11px;border:1px solid rgba(56,189,248,0.4);background:rgba(14,165,233,0.12);color:#bae6fd;font-size:11.5px;font-weight:700;cursor:pointer;">HD PNG</button></div></div><div id="pvxRecPreviewCard" style="display:none;background:rgba(255,255,255,0.035);border:1px solid rgba(56,189,248,0.26);border-radius:14px;padding:12px;flex-direction:column;gap:10px;"><div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;color:#38bdf8;"><span>LATEST TAKE</span><span id="pvxRecMeta" style="font-family:ui-monospace,monospace;color:#cbd5e1;">—</span></div><div id="pvxRecMediaWrap"></div><button type="button" id="pvxRecDownloadBtn" style="padding:9px;border-radius:10px;border:1px solid #38bdf8;background:linear-gradient(135deg,#1d9bf0,#0ea5e9);color:#fff;font-size:12px;font-weight:700;cursor:pointer;">&#11015; Download Take</button></div></div>`;
      document.body.appendChild(backdrop); document.body.appendChild(drawer);
      const close = () => { drawer.style.display = "none"; backdrop.style.display = "none"; };
      backdrop.addEventListener("click", close); drawer.querySelector("#pvxRecClose").addEventListener("click", close);
      drawer.querySelectorAll("#pvxRecModes button").forEach((btn) => { btn.addEventListener("click", () => { if (recording) return; mode = btn.getAttribute("data-rm"); drawer.querySelectorAll("#pvxRecModes button").forEach((b) => { const on = b === btn; b.style.borderColor = on ? "#38bdf8" : "rgba(255,255,255,0.12)"; b.style.background = on ? "rgba(56,189,248,0.18)" : "rgba(255,255,255,0.03)"; b.style.color = on ? "#fff" : "#cbd5e1"; }); }); });
      drawer.querySelector("#pvxRecStampBtn").addEventListener("click", (e) => { logoStamp = !logoStamp; e.currentTarget.textContent = "PRIOVEX | LABS Stamp: " + (logoStamp ? "ON" : "OFF"); });
      drawer.querySelector("#pvxRecPngBtn").addEventListener("click", () => { if (cfg) exportHdFrame(cfg.getCanvas(), cfg.slug, cfg.toast); });
      drawer.querySelector("#pvxRecDownloadBtn").addEventListener("click", () => { if (lastBlob) downloadBlob(lastBlob, `priovex-labs-${(cfg && cfg.slug) || "app"}-${formatStamp()}.${lastExt}`); });
      drawer.querySelector("#pvxRecActionBtn").addEventListener("click", toggleRec);
    }
    function showTake(blob, ext, isAudio) {
      lastBlob = blob; lastExt = ext;
      const url = URL.createObjectURL(blob), mb = (blob.size / 1048576).toFixed(2);
      drawer.querySelector("#pvxRecMeta").textContent = `${ext.toUpperCase()} · ${mb} MB`;
      drawer.querySelector("#pvxRecMediaWrap").innerHTML = isAudio ? `<audio controls src="${url}" style="width:100%;"></audio>` : `<video controls playsinline src="${url}" style="width:100%;max-height:190px;border-radius:10px;background:#000;"></video>`;
      drawer.querySelector("#pvxRecPreviewCard").style.display = "flex";
    }
    function toggleRec() {
      if (!cfg) return;
      const btn = drawer.querySelector("#pvxRecActionBtn"), tm = drawer.querySelector("#pvxRecTimer");
      if (!recording) {
        if (mode !== "visual" && cfg.ensureAudio && !cfg.ensureAudio()) return;
        recording = true; startTime = Date.now(); btn.innerHTML = "&#9632; STOP REC";
        clearInterval(timerId);
        timerId = setInterval(() => { const s = Math.floor((Date.now() - startTime) / 1000); tm.textContent = `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`; }, 300);
        if (mode === "wav24" || mode === "wav32") {
          const ac = cfg.getAudioCtx(), src = cfg.getMasterNode(); wavL = []; wavR = [];
          try {
            wavNode = ac.createScriptProcessor(4096, 2, 2);
            wavNode.onaudioprocess = (ev) => { if (!recording) return; wavL.push(new Float32Array(ev.inputBuffer.getChannelData(0))); wavR.push(new Float32Array(ev.inputBuffer.getChannelData(1))); };
            wavSink = ac.createGain(); wavSink.gain.value = 0; src.connect(wavNode); wavNode.connect(wavSink).connect(ac.destination);
          } catch (e) { recording = false; }
        } else {
          try {
            const c = cfg.getCanvas(), isVis = mode === "visual", aStream = (!isVis && cfg.getAudioStream) ? cfg.getAudioStream() : null;
            const tracks = c.captureStream(60).getVideoTracks().slice();
            if (!isVis && aStream) aStream.getAudioTracks().forEach((t) => tracks.push(t));
            const chunks = [];
            mediaRec = new MediaRecorder(new MediaStream(tracks));
            mediaRec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
            mediaRec.onstop = () => { const fm = mediaRec.mimeType || "video/webm"; showTake(new Blob(chunks, { type: fm }), fm.includes("mp4") ? "mp4" : "webm", false); };
            mediaRec.start(200);
          } catch (e) { recording = false; clearInterval(timerId); btn.innerHTML = "&#9679; START REC"; }
        }
      } else {
        recording = false; clearInterval(timerId); btn.innerHTML = "&#9679; START REC";
        if (wavNode) { try { cfg.getMasterNode().disconnect(wavNode); wavNode.disconnect(); if (wavSink) wavSink.disconnect(); } catch (e) {} wavNode = null; wavSink = null; if (wavL.length) showTake(mode === "wav32" ? encodeWav32Float(wavL, wavR, cfg.getAudioCtx().sampleRate) : encodeWav24(wavL, wavR, cfg.getAudioCtx().sampleRate), "wav", true); }
        if (mediaRec && mediaRec.state !== "inactive") { try { mediaRec.stop(); } catch (e) {} mediaRec = null; }
      }
    }
    return { register: (o) => { cfg = o; }, open: () => { ensureDrawer(); backdrop.style.display = "block"; drawer.style.display = "flex"; }, shouldStamp };
  })();

  // ==========================================================================
  // VEXORA™ v0.021 — UNBIASED 12-MODE · 10-RHYTHM · EUCLIDEAN AUDIO ENGINE
  // ==========================================================================
  window.PRIOVEX_VEXORA = (function () {
    const NOTE_NAMES = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
    const MODES = [
      { id:"dorian",     name:"Dorian Groove",     iv:[0,2,3,5,7,9,10] },
      { id:"lydian",     name:"Lydian Horizon",    iv:[0,2,4,6,7,9,11] },
      { id:"phrygdom",   name:"Phrygian Solar",    iv:[0,1,4,5,7,8,10] },
      { id:"aeolian",    name:"Midnight Aeolian",  iv:[0,2,3,5,7,8,10] },
      { id:"hirajoshi",  name:"Hirajoshi Silk",    iv:[0,2,3,7,8] },
      { id:"mixolydian", name:"Mixolydian Pulse",  iv:[0,2,4,5,7,9,10] },
      { id:"harmmin",    name:"Harmonic Minor",    iv:[0,2,3,5,7,8,11] },
      { id:"majpent",    name:"Luminous Pent",     iv:[0,2,4,7,9] },
      { id:"wholetone",  name:"Whole-Tone Drift",  iv:[0,2,4,6,8,10] },
      { id:"hungarian",  name:"Velvet Gypsy",      iv:[0,2,3,6,7,8,11] },
      { id:"pelog",      name:"Balinese Pelog",    iv:[0,1,3,7,8] },
      { id:"lydaug",     name:"Nebula Augmented",  iv:[0,2,4,6,8,9,11] }
    ];
    const RHYTHMS = [
      { id:"triphop",    name:"Downtempo Trip-Hop",  minBpm:82,  maxBpm:94,  swing:0.14, steps:16, kP:3, sP:2, hP:7,  style:"broken" },
      { id:"afro",       name:"Afro-House Clave",    minBpm:118, maxBpm:124, swing:0.08, steps:16, kP:4, sP:3, hP:11, style:"afro" },
      { id:"chicago",    name:"Organic Deep House",  minBpm:120, maxBpm:126, swing:0.05, steps:16, kP:4, sP:2, hP:8,  style:"four" },
      { id:"ukg",        name:"UKG 2-Step Shuffle",  minBpm:130, maxBpm:136, swing:0.20, steps:16, kP:3, sP:2, hP:9,  style:"2step" },
      { id:"trance",     name:"Melodic Progressive", minBpm:132, maxBpm:138, swing:0.02, steps:16, kP:4, sP:2, hP:12, style:"rolling" },
      { id:"breakbeat",  name:"Electro Breakbeat",   minBpm:136, maxBpm:144, swing:0.06, steps:16, kP:5, sP:3, hP:10, style:"broken" },
      { id:"halftime",   name:"Half-Time Sub Space", minBpm:138, maxBpm:144, swing:0.04, steps:16, kP:2, sP:1, hP:9,  style:"half" },
      { id:"liquiddnb",  name:"Liquid Drum & Bass",  minBpm:166, maxBpm:174, swing:0.03, steps:16, kP:2, sP:2, hP:12, style:"dnb" },
      { id:"oddmeter",   name:"Euclidean 5/4 Pulse", minBpm:108, maxBpm:128, swing:0.04, steps:20, kP:5, sP:3, hP:11, style:"euclid" },
      { id:"polymetric", name:"Ambient Polymetric",  minBpm:78,  maxBpm:96,  swing:0.07, steps:14, kP:3, sP:2, hP:7,  style:"euclid" }
    ];
    const TIMBRES = [
      { id:"warmpoly", name:"Warm Analog Poly",  wave:"triangle", lpf:1650, q:1.2 },
      { id:"fmglass",  name:"FM Crystal Pluck",  wave:"sine",     lpf:2600, q:0.9 },
      { id:"rhodes",   name:"Velvet Rhodes",     wave:"triangle", lpf:1400, q:1.0 },
      { id:"bowed",    name:"Bowed Harmonics",   wave:"sawtooth", lpf:960,  q:1.6 },
      { id:"resarp",   name:"Resonant Moog Arp", wave:"sawtooth", lpf:1320, q:2.2 },
      { id:"marimba",  name:"Rosewood Mallet",   wave:"sine",     lpf:1800, q:0.8 }
    ];

    function euclidean(steps, pulses, rot) {
      const out = new Array(steps).fill(0);
      if (pulses <= 0) return out;
      for (let i = 0; i < pulses; i++) {
        out[(Math.floor((i * steps) / pulses) + (rot || 0)) % steps] = 1;
      }
      return out;
    }

    function midiToFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }

    function createMusicGenome(scopeKey) {
      const rng = window.PRIOVEX_RNG;
      const key = scopeKey || "global";
      const mode = rng.pickItem(MODES, "vx_mode_" + key);
      const rhythm = rng.pickItem(RHYTHMS, "vx_rhy_" + key);
      const timbre = rng.pickItem(TIMBRES, "vx_tim_" + key);
      const rootMidi = 41 + rng.pickIndex(12, "vx_root_" + key); // F2..E3 full 12-key coverage
      const bpm = rng.rangeInt(rhythm.minBpm, rhythm.maxBpm);
      const steps = rhythm.steps;

      let kickPat = euclidean(steps, rhythm.kP, 0);
      let snarePat = euclidean(steps, rhythm.sP, Math.floor(steps / 4));
      if (rhythm.style === "dnb" && steps === 16) {
        kickPat = [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0];
        snarePat = [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0];
      } else if (rhythm.style === "2step" && steps === 16) {
        kickPat = [1,0,0,0, 0,0,0,1, 0,0,1,0, 0,0,0,0];
        snarePat = [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0];
      } else if (rhythm.style === "half" && steps === 16) {
        kickPat = [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0];
        snarePat = [0,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0];
      }
      const hatPat = euclidean(steps, rhythm.hP, rng.rangeInt(0, 2));
      const percPat = euclidean(steps, rng.rangeInt(3, 6), rng.rangeInt(1, 5));
      const arpPat = euclidean(steps, rng.rangeInt(5, Math.min(11, steps - 2)), rng.rangeInt(0, 3));

      // Algorithmic Markov-like 4-bar chord root progression
      const progBank = [[0, 3, 4, 2], [0, 5, 3, 4], [0, 2, 5, 3], [0, 4, 1, 5], [0, 3, 5, 1], [0, 1, 4, 2]];
      const chordDegs = rng.pickItem(progBank, "vx_prog_" + key);
      const motif = [];
      let cur = rng.rangeInt(0, mode.iv.length - 1);
      for (let i = 0; i < 8; i++) {
        motif.push(cur);
        cur = (cur + rng.pickItem([-2, -1, 1, 2, 3]) + mode.iv.length * 4) % mode.iv.length;
      }

      const hash = "VXR-" + (rng.u32() & 0xFFFF).toString(16).toUpperCase().padStart(4, "0");
      return {
        version: ENGINE_VERSION, hash,
        mode, rhythm, timbre, rootMidi, rootName: NOTE_NAMES[rootMidi % 12],
        bpm, swing: rhythm.swing, steps,
        kickPat, snarePat, hatPat, percPat, arpPat, chordDegs, motif
      };
    }

    function degreeToMidi(genome, deg, octShift) {
      const iv = genome.mode.iv, len = iv.length;
      const d = ((deg % len) + len) % len;
      const oct = Math.floor(deg / len) + (octShift || 0);
      return genome.rootMidi + iv[d] + oct * 12;
    }

    // Live Adaptive VEXORA™ v0.021 Web Audio Session (for Games & Studios)
    function createSession(opts) {
      const scope = (opts && opts.scope) || "app";
      let genome = createMusicGenome(scope);
      let ac = null, sumBus = null, masterGain = null, analyser = null, mediaDest = null, noiseBuf = null;
      let masterFilter = null, delayL = null, delayR = null, delaySend = null;
      let running = false, enabled = true, energy = 0.35, turbo = 0, level = 1;
      let step = 0, bar = 0, nextTime = 0, timer = null;
      const freqData = new Uint8Array(128);

      function ensure() {
        if (ac) {
          if (ac.state === "suspended" || ac.state === "interrupted") ac.resume().catch(() => {});
          return true;
        }
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        ac = new AC({ latencyHint: "interactive" });
        if (ac.state === "suspended" || ac.state === "interrupted") ac.resume().catch(() => {});

        const nLen = ac.sampleRate * 2;
        noiseBuf = ac.createBuffer(2, nLen, ac.sampleRate);
        for (let c = 0; c < 2; c++) { const d = noiseBuf.getChannelData(c); for (let i = 0; i < nLen; i++) d[i] = Math.random() * 2 - 1; }

        sumBus = ac.createGain(); sumBus.gain.value = 0.48;
        const hpf = ac.createBiquadFilter(); hpf.type = "highpass"; hpf.frequency.value = 32; hpf.Q.value = 0.7071;
        masterFilter = ac.createBiquadFilter(); masterFilter.type = "lowpass"; masterFilter.frequency.value = 14000; masterFilter.Q.value = 0.7071;

        // Stereo Ping-Pong Space Delay
        delaySend = ac.createGain(); delaySend.gain.value = 0.24;
        delayL = ac.createDelay(1.5); delayR = ac.createDelay(1.5);
        const dt = Math.min(0.65, (60 / genome.bpm) * 0.75);
        delayL.delayTime.value = dt; delayR.delayTime.value = dt * 0.5;
        const dLp = ac.createBiquadFilter(); dLp.type = "lowpass"; dLp.frequency.value = 2100;
        const fbL = ac.createGain(); fbL.gain.value = 0.30;
        const fbR = ac.createGain(); fbR.gain.value = 0.28;
        const dRet = ac.createGain(); dRet.gain.value = 0.34;
        delaySend.connect(dLp); dLp.connect(delayL); delayL.connect(fbL).connect(delayR); delayR.connect(fbR).connect(delayL);
        delayL.connect(dRet); delayR.connect(dRet); dRet.connect(sumBus);

        const limiter = ac.createDynamicsCompressor();
        limiter.threshold.value = -2.0; limiter.knee.value = 6; limiter.ratio.value = 12; limiter.attack.value = 0.003; limiter.release.value = 0.12;
        masterGain = ac.createGain(); masterGain.gain.value = enabled ? 0.84 : 0.0001;
        analyser = ac.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = 0.8;

        sumBus.connect(hpf).connect(masterFilter).connect(limiter).connect(masterGain).connect(analyser).connect(ac.destination);
        if (ac.createMediaStreamDestination) { mediaDest = ac.createMediaStreamDestination(); masterGain.connect(mediaDest); }
        return true;
      }

      function panRoute(node, panVal) {
        if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-0.9, Math.min(0.9, panVal || 0)); node.connect(p); return p; }
        return node;
      }

      function trigKick(t, vel) {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine"; o.frequency.setValueAtTime(118, t); o.frequency.exponentialRampToValueAtTime(44, t + 0.065);
        g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.56 * vel, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.26);
        o.connect(g).connect(sumBus); o.start(t); o.stop(t + 0.28);
      }

      function trigSnare(t, vel) {
        const n = ac.createBufferSource(); n.buffer = noiseBuf;
        const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1650; bp.Q.value = 1.1;
        const g = ac.createGain(); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.24 * vel, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.14);
        n.connect(bp).connect(g).connect(sumBus); n.start(t, Math.random()); n.stop(t + 0.16);
      }

      function trigHat(t, vel, pan) {
        const n = ac.createBufferSource(); n.buffer = noiseBuf;
        const hp = ac.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 6200;
        const g = ac.createGain(); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.09 * vel, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.045);
        const out = panRoute(g, pan); n.connect(hp).connect(g); out.connect(sumBus); n.start(t, Math.random()); n.stop(t + 0.06);
      }

      function trigBass(t, midi, dur, vel) {
        const o = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain();
        o.type = genome.rhythm.style === "rolling" ? "sawtooth" : "triangle";
        o.frequency.setValueAtTime(midiToFreq(midi - 12), t);
        lp.type = "lowpass"; lp.frequency.setValueAtTime(240 + energy * 380 + turbo * 260, t); lp.frequency.exponentialRampToValueAtTime(120, t + dur);
        g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.28 * vel, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
        o.connect(lp).connect(g).connect(sumBus); o.start(t); o.stop(t + dur + 0.04);
      }

      function trigSynth(t, midi, dur, vel, pan) {
        const tb = genome.timbre, f = midiToFreq(midi);
        const o1 = ac.createOscillator(), o2 = ac.createOscillator();
        o1.type = tb.wave; o2.type = "sine";
        o1.frequency.setValueAtTime(f, t); o2.frequency.setValueAtTime(f * (tb.id === "fmglass" ? 2.0 : 1.003), t);
        const lp = ac.createBiquadFilter(); lp.type = "lowpass";
        lp.frequency.setValueAtTime(Math.min(5200, tb.lpf * (0.7 + energy * 0.7 + turbo * 0.5)), t);
        lp.frequency.exponentialRampToValueAtTime(380, t + dur); lp.Q.value = tb.q;
        const g = ac.createGain(); g.gain.setValueAtTime(0.0008, t); g.gain.linearRampToValueAtTime(0.14 * vel, t + (tb.id === "bowed" ? 0.08 : 0.01)); g.gain.exponentialRampToValueAtTime(0.0006, t + dur);
        const g2 = ac.createGain(); g2.gain.value = tb.id === "fmglass" ? 0.22 : 0.45;
        o1.connect(lp); o2.connect(g2).connect(lp); lp.connect(g);
        const out = panRoute(g, pan); out.connect(sumBus); out.connect(delaySend);
        o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
      }

      function trigPadChord(t, rootDeg, dur) {
        [0, 2, 4].forEach((off, idx) => {
          const m = degreeToMidi(genome, rootDeg + off, 1);
          const o = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain();
          o.type = idx === 0 ? "sine" : "triangle"; o.frequency.setValueAtTime(midiToFreq(m), t);
          lp.type = "lowpass"; lp.frequency.value = 900 + energy * 600;
          g.gain.setValueAtTime(0.0006, t); g.gain.linearRampToValueAtTime(0.065, t + Math.min(0.45, dur * 0.3)); g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
          const out = panRoute(g, (idx - 1) * 0.48); o.connect(lp).connect(g); out.connect(sumBus); out.connect(delaySend);
          o.start(t); o.stop(t + dur + 0.06);
        });
      }

      function scheduleStep(stIdx, barIdx, t, sixteenth) {
        const chordDeg = genome.chordDegs[Math.floor(barIdx / 2) % genome.chordDegs.length];
        const sw = (stIdx % 2 === 1) ? sixteenth * genome.swing : 0;
        const ts = t + sw;

        // Bar 0 opens smoothly with lush neutral harmonic pad + melody; percussion enters cleanly at Bar 1+
        if (stIdx === 0 && barIdx % 2 === 0) trigPadChord(ts, chordDeg, sixteenth * genome.steps * 1.9);
        if (barIdx >= 1 || energy > 0.55) {
          if (genome.kickPat[stIdx]) trigKick(ts, 0.78 + energy * 0.22);
          if (genome.snarePat[stIdx] && (energy > 0.25 || barIdx >= 2)) trigSnare(ts, 0.70 + energy * 0.30);
          if (genome.hatPat[stIdx]) trigHat(ts, (stIdx % 2 === 0 ? 0.85 : 0.48) * (0.6 + energy * 0.4 + turbo * 0.25), (stIdx % 2 === 0 ? -0.35 : 0.35));
        }
        if (genome.kickPat[stIdx] || (genome.percPat[stIdx] && energy > 0.4)) {
          const bDeg = chordDeg + (stIdx % 4 === 2 ? 4 : 0);
          trigBass(ts, degreeToMidi(genome, bDeg, 0), sixteenth * 2.4, 0.75 + energy * 0.25);
        }
        if (genome.arpPat[stIdx]) {
          const mDeg = chordDeg + genome.motif[(stIdx + barIdx) % genome.motif.length];
          trigSynth(ts, degreeToMidi(genome, mDeg, turbo > 0.3 ? 2 : 1), sixteenth * 2.2, 0.72 + energy * 0.28, Math.sin(stIdx * 0.9) * 0.55);
        }
      }

      function tick() {
        if (!running || !enabled || !ac || ac.state !== "running") return;
        const effBpm = Math.min(182, genome.bpm + (level - 1) * 3 + turbo * 10);
        const sixteenth = (60 / effBpm) / 4;
        if (nextTime < ac.currentTime - 0.2 || nextTime > ac.currentTime + 1.5) nextTime = ac.currentTime + 0.04;
        while (nextTime < ac.currentTime + 0.12) {
          scheduleStep(step, bar, nextTime, sixteenth);
          nextTime += Math.max(0.04, sixteenth);
          step++;
          if (step >= genome.steps) { step = 0; bar++; }
        }
      }

      return {
        getGenome: () => genome,
        ensureAudio: ensure,
        getAudioCtx: () => ac,
        getMasterNode: () => masterGain,
        getAnalyser: () => analyser,
        getStream: () => mediaDest ? mediaDest.stream : null,
        isEnabled: () => enabled,
        start() {
          if (!ensure()) return false;
          running = true; step = 0; bar = 0; nextTime = ac.currentTime + 0.04;
          if (masterGain) masterGain.gain.setTargetAtTime(enabled ? 0.84 : 0.0001, ac.currentTime, 0.05);
          clearInterval(timer); timer = setInterval(tick, 24);
          return true;
        },
        stop() {
          running = false; clearInterval(timer);
          if (ac && masterGain) masterGain.gain.setTargetAtTime(0.0001, ac.currentTime, 0.08);
        },
        setEnabled(on) {
          enabled = !!on;
          if (enabled) ensure();
          if (ac && masterGain) masterGain.gain.setTargetAtTime(enabled ? 0.84 : 0.0001, ac.currentTime, 0.04);
          return enabled;
        },
        setEnergy(v) { energy = Math.max(0, Math.min(1, v)); },
        setTurbo(v) {
          turbo = Math.max(0, Math.min(1, v));
          if (ac && masterFilter) masterFilter.frequency.setTargetAtTime(11000 + turbo * 7500, ac.currentTime, 0.08);
        },
        setLevel(lv) {
          level = Math.max(1, lv || 1);
          if (ac && delayL && delayR) {
            const dt = Math.min(0.65, (60 / (genome.bpm + (level - 1) * 3)) * 0.75);
            delayL.delayTime.setTargetAtTime(dt, ac.currentTime, 0.15);
            delayR.delayTime.setTargetAtTime(dt * 0.5, ac.currentTime, 0.15);
          }
        },
        reroll() {
          genome = createMusicGenome(scope);
          bar = 0; step = 0;
          if (ac && delayL && delayR) {
            const dt = Math.min(0.65, (60 / genome.bpm) * 0.75);
            delayL.delayTime.setTargetAtTime(dt, ac.currentTime, 0.12);
            delayR.delayTime.setTargetAtTime(dt * 0.5, ac.currentTime, 0.12);
          }
          return genome;
        },
        playPickup(combo, normX) {
          if (!enabled || !ensure()) return;
          const t = ac.currentTime, m = degreeToMidi(genome, combo % genome.mode.iv.length, 2);
          trigSynth(t, m, 0.42, 1.1, ((normX || 0.5) - 0.5) * 1.6);
        },
        playGraze(normX) {
          if (!enabled || !ensure()) return;
          const t = ac.currentTime, m = degreeToMidi(genome, 4, 2);
          trigSynth(t, m, 0.24, 0.85, ((normX || 0.5) - 0.5) * 1.5);
        },
        playBurst() {
          if (!enabled || !ensure()) return;
          const t = ac.currentTime;
          [0, 2, 4, 7].forEach((d, i) => trigSynth(t + i * 0.03, degreeToMidi(genome, d, 2), 0.75, 0.95, (i - 1.5) * 0.4));
          trigKick(t, 1.0);
        },
        playLevelUp() {
          if (!enabled || !ensure()) return;
          const t = ac.currentTime;
          [0, 2, 4, 6, 7].forEach((d, i) => trigSynth(t + i * 0.055, degreeToMidi(genome, d, 2), 0.85, 0.92, (i - 2) * 0.35));
        },
        playHit() {
          if (!enabled || !ensure()) return;
          const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
          o.type = "sine"; o.frequency.setValueAtTime(145, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.36);
          g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.32, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.4);
          o.connect(g).connect(sumBus); o.start(t); o.stop(t + 0.42);
        },
        getBands() {
          if (!analyser || !enabled) return { sub: 0.14, mid: 0.14, air: 0.10 };
          analyser.getByteFrequencyData(freqData);
          let s = 0, m = 0, a = 0;
          for (let i = 0; i < 8; i++) s += freqData[i];
          for (let i = 8; i < 40; i++) m += freqData[i];
          for (let i = 40; i < 96; i++) a += freqData[i];
          return { sub: s / (8 * 255), mid: m / (32 * 255), air: a / (56 * 255) };
        }
      };
    }

    // Dynamic VEXORA™ v0.021 Pop-Up Informational Card (?)
    const PILLARS = [
      { label:"01 12 Modes × 12 Keys", title:"Zero-Bias Full-Spectrum Harmony", body:"Spans 12 distinct musical modes (Dorian, Lydian, Phrygian Solar, Hirajoshi, Pelog, Hungarian, Whole-Tone & more) across all 12 chromatic keys with 3-step anti-repeat cryptographic memory.", spec:"12 Modes · 12 Roots · PRIOVEX_RNG" },
      { label:"02 10 Rhythms (78–174)", title:"Bjorklund Euclidean & Multi-Genre Groove Machine", body:"Generates fresh patterns across 10 rhythm archetypes from 78 BPM Polymetric Ambient & 88 BPM Trip-Hop up to 134 BPM UKG/Trance, 5/4 Odd-Meter, and 174 BPM Liquid DnB.", spec:"Euclidean Generator · 78–174 BPM · 6 Timbres" },
      { label:"03 Clean Mastering", title:"Zero-Distortion Studio Bus (.021)", body:"0.48 pre-bus headroom, 32 Hz HPF, stereo ping-pong space delay, transparent -2.0 dBFS limiting, and automatic Safari/Chrome 'interrupted' context recovery.", spec:"32 Hz HPF · -2.0 dBFS Limiter · Mobile Auto-Resume" },
      { label:"04 Adaptive Game Sync", title:"Dynamic Level, Combo & Turbo Audio", body:"Automatically scales filter openness, harmonic density, and tempo progression as you advance levels or ignite Turbo Mode across PRIOVEX games.", spec:"Real-Time Energy + Turbo Modulation" }
    ];
    let bd = null, raf = null, lastMs = 0, t = 0, ap = 0, sampleGenome = null;
    function renderP() { const p = PILLARS[ap]; bd.querySelectorAll(".vx-p-btn").forEach((b, i) => b.classList.toggle("active", i === ap)); bd.querySelector("#vxDetailBox").innerHTML = `<strong>${p.title}</strong><p>${p.body}</p><span class="vx-spec-tag">${p.spec}</span>`; }
    function syncSampleGenome() {
      if (!bd || !sampleGenome) return;
      bd.querySelector("#vxSeedReadout").textContent = `${sampleGenome.rootName} ${sampleGenome.mode.name} · ${sampleGenome.rhythm.name} (${sampleGenome.bpm} BPM) [${sampleGenome.hash}]`;
    }
    function draw(now) {
      if (!bd || !bd.classList.contains("open") || document.hidden) { raf = null; return; }
      raf = requestAnimationFrame(draw); if (now - lastMs < 33) return; lastMs = now;
      const cv = bd.querySelector("#vxBannerCanvas"), r = cv.getBoundingClientRect(); if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (cv.width !== Math.floor(r.width * dpr)) { cv.width = Math.floor(r.width * dpr); cv.height = Math.floor(r.height * dpr); }
      const c = cv.getContext("2d", { alpha: false }); c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = ["#f5a642", "#38bdf8", "#a855f7"]; t += 0.035; c.fillStyle = "#060b16"; c.fillRect(0, 0, r.width, r.height);
      c.save(); c.globalCompositeOperation = "lighter";
      const spd = sampleGenome ? (sampleGenome.bpm / 110) : 1.0;
      for (let l = 0; l < 4; l++) { c.beginPath(); for (let x = 0; x <= r.width; x += 8) { const nx = x / r.width, y = r.height * (0.34 + l * 0.11) + Math.sin(nx * (6 + l * 2.4) + t * spd * (1.2 + l * 0.25)) * 18 * Math.sin(nx * Math.PI); if (x === 0) c.moveTo(x, y); else c.lineTo(x, y); } c.strokeStyle = cols[l % 3]; c.lineWidth = l === 0 ? 2.2 : 1.3; c.stroke(); }
      c.restore();
    }
    function openInfo(pIdx) {
      if (!bd) {
        bd = document.createElement("div"); bd.id = "pvxVexoraBackdrop"; bd.setAttribute("role", "dialog"); bd.setAttribute("aria-modal", "true");
        bd.innerHTML = `<div class="vx-card"><div class="vx-stage-wrap"><canvas id="vxBannerCanvas"></canvas><div class="vx-stage-hud"><div class="vx-top-row"><span class="vx-chip">PRIOVEX AUDIO ENGINE · v${ENGINE_VERSION}</span><button type="button" class="vx-close" id="vxCloseBtn">✕ Close</button></div><div class="vx-title-row"><h3>VEXORA&trade; <small style="font-size:12px;letter-spacing:0.06em;">v${ENGINE_VERSION}</small></h3><span class="vx-seed-readout" id="vxSeedReadout"></span></div></div></div><div class="vx-body"><p class="vx-lead"><strong style="color:#fff;">PRIOVEX VEXORA&trade; v${ENGINE_VERSION}</strong> eliminates repetitive bias with 12 musical modes, 12 roots, 10 rhythm archetypes (78–174 BPM), Euclidean groove synthesis, and adaptive game audio.</p><div class="vx-pillars-bar">${PILLARS.map((p, i) => `<button type="button" class="vx-p-btn${i===0?" active":""}" data-vxp="${i}">${p.label}</button>`).join("")}</div><div class="vx-detail-box" id="vxDetailBox"></div><div class="vx-foot-actions"><button type="button" class="vx-roll-btn" id="vxRollSeedBtn">&#8635; Roll Unbiased VEXORA&trade; Seed</button><a href="${BASE}/game-aether.html" class="vx-launch-btn">Play Aether &rarr;</a></div><div class="vx-ip-line">VEXORA&trade; v${ENGINE_VERSION} is proprietary audio technology of PRIOVEX&trade; / PRIOVEX | LABS&trade;.</div></div></div>`;
        document.body.appendChild(bd);
        const close = () => { bd.classList.remove("open"); if (raf) { cancelAnimationFrame(raf); raf = null; } };
        bd.querySelector("#vxCloseBtn").addEventListener("click", close);
        bd.addEventListener("click", (e) => { if (e.target === bd) close(); });
        bd.querySelector("#vxRollSeedBtn").addEventListener("click", () => { sampleGenome = createMusicGenome("modal"); syncSampleGenome(); });
        bd.querySelectorAll(".vx-p-btn").forEach((b) => b.addEventListener("click", () => { ap = Number(b.dataset.vxp) || 0; renderP(); }));
        window.addEventListener("keydown", (e) => { if (e.key === "Escape" && bd.classList.contains("open")) close(); });
      }
      if (typeof pIdx === "number") ap = pIdx;
      sampleGenome = createMusicGenome("modal"); syncSampleGenome(); renderP(); bd.classList.add("open");
      if (!raf) raf = requestAnimationFrame(draw);
    }

    return { version: ENGINE_VERSION, MODES, RHYTHMS, TIMBRES, euclidean, midiToFreq, createMusicGenome, degreeToMidi, createSession, openInfo };
  })();

  // ==========================================================================
  // LUMAVEX™ v0.021 — 12-WORLD · 10-GEOMETRY · STARRY DUST VISUAL ENGINE
  // ==========================================================================
  window.PRIOVEX_LUMAVEX = (function () {
    const WORLDS = [
      { id:"solar",     name:"Solar Amber",        bg1:"#231308", bg2:"#070403", p1:"#f5a642", p2:"#ff6b6b", p3:"#ffe082" },
      { id:"abyssal",   name:"Abyssal Cyan",       bg1:"#061b2a", bg2:"#02070e", p1:"#22d3ee", p2:"#38bdf8", p3:"#a5f3fc" },
      { id:"crimson",   name:"Crimson Eclipse",    bg1:"#260916", bg2:"#090206", p1:"#fb7185", p2:"#f59e0b", p3:"#fda4af" },
      { id:"emerald",   name:"Emerald Canopy",     bg1:"#06221b", bg2:"#020a08", p1:"#34d399", p2:"#22d3ee", p3:"#a7f3d0" },
      { id:"ultravio",  name:"Ultraviolet Prism",  bg1:"#1a0c2e", bg2:"#05030c", p1:"#c084fc", p2:"#f472b6", p3:"#38bdf8" },
      { id:"rosequartz",name:"Rose Quartz Dusk",   bg1:"#251120", bg2:"#09040a", p1:"#f472b6", p2:"#fbbf24", p3:"#fbcfe8" },
      { id:"obsidgold", name:"Obsidian Gold",      bg1:"#1d170b", bg2:"#060503", p1:"#fbbf24", p2:"#e8b86d", p3:"#fef08a" },
      { id:"glacial",   name:"Glacial Mint",       bg1:"#091e26", bg2:"#03080d", p1:"#5eead4", p2:"#93c5fd", p3:"#e0f2fe" },
      { id:"terracot",  name:"Terracotta Dusk",    bg1:"#28140d", bg2:"#0a0504", p1:"#fb923c", p2:"#38b29b", p3:"#fed7aa" },
      { id:"cobalt",    name:"Electric Cobalt",    bg1:"#0a1430", bg2:"#03050f", p1:"#60a5fa", p2:"#c084fc", p3:"#38bdf8" },
      { id:"jadelagoon",name:"Jade Lagoon",        bg1:"#072026", bg2:"#020a0d", p1:"#2dd4bf", p2:"#f5a642", p3:"#99f6e4" },
      { id:"copperneb", name:"Copper Nebula",      bg1:"#241010", bg2:"#080406", p1:"#f97316", p2:"#e879f9", p3:"#fdba74" }
    ];
    const ATMOSPHERES = [
      { id:"godrays", name:"Volumetric Shafts" }, { id:"caustics", name:"Acoustic Caustics" },
      { id:"nebula", name:"Cosmic Nebula" }, { id:"horizon", name:"Hyper-Horizon Glow" }
    ];
    const GEOMETRIES = [
      { id:"tunnel",      name:"3D Warp Tunnel" },
      { id:"lissajous",   name:"Lissajous Ribbon Knot" },
      { id:"phyllotaxis", name:"Phyllotaxis Galaxy" },
      { id:"chladni",     name:"Chladni Nodal Plates" },
      { id:"catenary",    name:"Catenary Harp" },
      { id:"mandala",     name:"Sacred Kaleido Mandala" },
      { id:"orbital",     name:"Gyroscopic 3D Rings" },
      { id:"grid",        name:"Hyperbolic Horizon Grid" },
      { id:"ribbons",     name:"Flow-Field Nebula" },
      { id:"lattice",     name:"Prism Crystal Lattice" }
    ];

    function mulberry32(a) { let t = a >>> 0; return () => { t = (t + 0x6D2B79F5) >>> 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
    function hexRgb(hex) { const cl = String(hex || "#38bdf8").replace("#", ""), n = parseInt(cl.length === 3 ? cl.split("").map((c) => c + c).join("") : cl, 16) || 0x38bdf8; return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }; }
    function rgbaHex(hex, a) { const { r, g, b } = hexRgb(hex); return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a)).toFixed(3)})`; }

    function createStarfield(count) {
      const n = count || 180, stars = [];
      for (let i = 0; i < n; i++) {
        const ang = Math.random() * Math.PI * 2, rad = 0.08 + Math.pow(Math.random(), 0.7) * 1.45;
        stars.push({
          x: Math.cos(ang) * rad, y: Math.sin(ang) * rad,
          z: 0.05 + Math.random() * 1.0, pz: 1.0,
          r: 0.7 + Math.random() * 1.8, ci: i % 3, tw: Math.random() * 6.28
        });
      }
      return stars;
    }

    // 60FPS 3D Starry Dust Hyperspace Engine (Silky drift -> Blazing Starry Dust in Turbo Mode!)
    function renderStarryDust(ctx, W, H, dt, turbo, pal, stars, cx, cy) {
      if (!ctx || !stars || !stars.length) return;
      const ox = typeof cx === "number" ? cx : W * 0.5;
      const oy = typeof cy === "number" ? cy : H * 0.5;
      const fov = Math.min(W, H) * (0.72 + turbo * 0.24);
      const cols = [pal.p1 || "#38bdf8", pal.p2 || "#c084fc", pal.p3 || "#fde68a"];
      const zSpd = (0.16 + turbo * 1.45) * dt;
      const activeN = Math.min(stars.length, Math.floor(stars.length * (0.42 + turbo * 0.58)));

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      for (let i = 0; i < activeN; i++) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= zSpd * (0.75 + (i % 5) * 0.14);
        if (s.z <= 0.03) {
          const a = Math.random() * Math.PI * 2, rad = 0.10 + Math.random() * 1.35;
          s.x = Math.cos(a) * rad; s.y = Math.sin(a) * rad; s.z = 1.0; s.pz = 1.0;
          continue;
        }
        const sx = ox + (s.x / s.z) * fov, sy = oy + (s.y / s.z) * fov;
        if (sx < -40 || sx > W + 40 || sy < -40 || sy > H + 40) continue;
        const depthAlpha = Math.min(1, (1 - s.z) * 1.35);
        const col = cols[s.ci];
        if (turbo > 0.12) {
          const stretchZ = Math.min(1.0, s.z + zSpd * (2.2 + turbo * 4.5));
          const px = ox + (s.x / stretchZ) * fov, py = oy + (s.y / stretchZ) * fov;
          ctx.strokeStyle = col;
          ctx.globalAlpha = depthAlpha * (0.42 + turbo * 0.55);
          ctx.lineWidth = Math.max(0.9, s.r * (1.2 - s.z * 0.7) * (1 + turbo * 0.6));
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(sx, sy); ctx.stroke();
        }
        ctx.fillStyle = turbo > 0.5 && i % 3 === 0 ? "#ffffff" : col;
        ctx.globalAlpha = depthAlpha * (0.55 + turbo * 0.45);
        ctx.beginPath(); ctx.arc(sx, sy, Math.max(0.7, s.r * (1.35 - s.z * 0.8)), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    function createSeed(seedInt) {
      const num = typeof seedInt === "number" ? (seedInt >>> 0) : window.PRIOVEX_RNG.u32();
      const rand = mulberry32(num);
      const world = typeof seedInt === "number" ? WORLDS[Math.floor(rand() * WORLDS.length)] : window.PRIOVEX_RNG.pickItem(WORLDS, "lx_world");
      const atmosphere = typeof seedInt === "number" ? ATMOSPHERES[Math.floor(rand() * ATMOSPHERES.length)] : window.PRIOVEX_RNG.pickItem(ATMOSPHERES, "lx_atmos");
      const geometry = typeof seedInt === "number" ? GEOMETRIES[Math.floor(rand() * GEOMETRIES.length)] : window.PRIOVEX_RNG.pickItem(GEOMETRIES, "lx_geom");
      const symmetry = [6, 8, 10, 12, 14][Math.floor(rand() * 5)];
      const ratio = [[2,3],[3,4],[3,5],[4,5],[5,6]][Math.floor(rand() * 5)];
      const hash = "LMX-" + (num & 0xFFFF).toString(16).toUpperCase().padStart(4, "0");
      const particles = [];
      for (let i = 0; i < 68; i++) particles.push({ x: rand(), y: rand(), r: 1.0 + rand() * 2.1, ph: rand() * 6.28, vx: (rand() - 0.5) * 0.0005, vy: -0.0002 - rand() * 0.0005, ci: i % 3 });
      return {
        version: ENGINE_VERSION, num, hash,
        harmony: world.name, harmonyId: world.id,
        atmosphere: atmosphere.name, atmosphereId: atmosphere.id,
        geometry: geometry.name, geometryId: geometry.id,
        symmetry, ratioA: ratio[0], ratioB: ratio[1],
        chladniN: 2 + Math.floor(rand() * 4), chladniM: 3 + Math.floor(rand() * 4),
        rayTilt: (rand() - 0.5) * 0.45, ringCount: 5 + Math.floor(rand() * 4),
        spinDir: rand() > 0.5 ? 1 : -1, flowFreq: 0.7 + rand() * 0.6,
        palette: { bg1: world.bg1, bg2: world.bg2, p1: world.p1, p2: world.p2, p3: world.p3 },
        particles
      };
    }

    function createStudioVariation(appId) {
      const seed = createSeed(), rand = mulberry32(seed.num ^ 0x9E3779B9), pal = seed.palette;
      const c1 = hexRgb(pal.p1), c2 = hexRgb(pal.p2), c3 = hexRgb(pal.p3);
      if (appId === "sunken-nave") return { hash: seed.hash, label: seed.harmony + " · " + seed.atmosphere, c1, c2, c3, rayCount: 4 + Math.floor(rand() * 4), roseSpokes: [8,10,12,16][Math.floor(rand()*4)], raySway: 18 + rand() * 26, spinSign: seed.spinDir };
      if (appId === "night-current") return { hash: seed.hash, label: seed.harmony + " · " + seed.hash, c1, c2, skyBot: pal.bg1, rainTilt: 2.0 + rand() * 2.6, beaconOrbit: 0.22 + rand() * 0.1 };
      return { hash: seed.hash, label: seed.harmony + " · " + seed.hash, c1, c2, ribCount: 8 + Math.floor(rand() * 5), swayAmp: 16 + rand() * 18, ringCount: 3 + Math.floor(rand() * 2) };
    }

    function render(ctx, W, H, t, seed, audio, opts) {
      if (!ctx || !seed) return;
      const a = audio || {}, sub = a.sub || 0.16, bass = a.bass || 0.16, mid = a.mid || 0.14, air = a.air || 0.10;
      const bins = a.bins || null, ptr = a.pointer || { x: 0.5, y: 0.5, active: false };
      const pal = (opts && opts.palette) || seed.palette, bloom = (opts && typeof opts.bloom === "number") ? opts.bloom : 1.0, partScale = (opts && typeof opts.particles === "number") ? opts.particles : 0.85;
      const cx = W * 0.5, cy = H * 0.5, minD = Math.min(W, H), cols = [pal.p1, pal.p2, pal.p3];
      const strokeGlow = (col, lw, alpha) => {
        if (bloom > 0.15) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = Math.min(0.32, 0.15 * bloom); ctx.strokeStyle = col; ctx.lineWidth = lw * (2.5 + bloom); ctx.stroke(); ctx.restore(); }
        ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.restore();
      };

      // Layer 1: Atmosphere Field
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (let b = 0; b < 3; b++) {
        const bx = cx + Math.cos(t * 0.26 + b * 2.1) * W * 0.24, by = cy + Math.sin(t * 0.22 + b * 1.7) * H * 0.20, br = minD * (0.36 + sub * 0.15);
        const ng = ctx.createRadialGradient(bx, by, 4, bx, by, br); ng.addColorStop(0, rgbaHex(cols[b], 0.22 + bass * 0.12)); ng.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = ng; ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      // Layer 2: 10 Distinct Geometry Engines
      const rad = minD * (0.31 + sub * 0.09);
      const gid = seed.geometryId;
      if (gid === "tunnel") {
        const sides = seed.symmetry >= 10 ? 8 : 6;
        for (let i = 0; i < 9; i++) {
          const p = ((i / 9 + t * 0.16) % 1), rr = 14 + Math.pow(p, 1.8) * Math.max(W, H) * 0.55;
          const rot = t * 0.2 * seed.spinDir + p * 0.6;
          ctx.beginPath();
          for (let s = 0; s <= sides; s++) {
            const ang = (s / sides) * Math.PI * 2 + rot;
            const x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr;
            if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          strokeGlow(cols[i % 3], 1.2 + p * 2.0, (1 - Math.abs(p - 0.55) * 1.4) * 0.85);
        }
      } else if (gid === "lissajous") {
        for (let k = 0; k < 3; k++) {
          ctx.beginPath(); const phase = t * (0.65 + k * 0.14) * seed.spinDir + k * 0.8, rs = rad * (0.76 + k * 0.14);
          for (let i = 0; i <= 120; i++) { const u = (i / 120) * Math.PI * 2, bv = bins ? bins[i % bins.length] : 0.14, rr = rs * (1 + bv * 0.25); const x = cx + Math.sin(u * seed.ratioA + phase) * rr * 1.12, y = cy + Math.sin(u * seed.ratioB - phase * 0.7) * rr * 0.82; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
          strokeGlow(cols[k], 1.7 - k * 0.25, 0.82 - k * 0.14);
        }
      } else if (gid === "phyllotaxis") {
        const ga = 2.399963229728653, cnt = Math.min(160, Math.max(70, Math.round(125 * Math.max(0.45, partScale))));
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        for (let i = 1; i <= cnt; i++) { const f = i / cnt, ang = i * ga + t * 0.35 * seed.spinDir, r = Math.sqrt(f) * rad * (1.28 + sub * 0.2); ctx.fillStyle = cols[i % 3]; ctx.globalAlpha = (1 - f * 0.5) * (0.55 + mid * 0.42); ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 2.0 + (1 - f) * 3.3, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      } else if (gid === "chladni") {
        for (let r = 0; r < seed.ringCount; r++) {
          const baseR = minD * (0.09 + r * 0.058) * (1 + sub * 0.15); ctx.beginPath();
          for (let i = 0; i <= 84; i++) { const a = (i / 84) * Math.PI * 2, nodal = Math.cos(a * seed.chladniN + t * 0.6 * seed.spinDir) * Math.cos(a * seed.chladniM - t * 0.45), rr = baseR + nodal * (14 + mid * 32); if (i === 0) ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); else ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
          ctx.closePath(); strokeGlow(cols[r % 3], 1.5, 0.78 - r * 0.08);
        }
      } else if (gid === "catenary" || gid === "ribbons") {
        for (let s = 0; s < 7; s++) {
          const y0 = H * (0.18 + (s / 6) * 0.64); ctx.beginPath();
          for (let x = 0; x <= W; x += 12) { const nx = x / W, env = Math.sin(nx * Math.PI), y = y0 + Math.sin(nx * (5 + s) + t * (1.0 + s * 0.16)) * (18 + mid * 44) * env; if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
          strokeGlow(cols[s % 3], 1.6, 0.76 - (s / 6) * 0.14);
        }
      } else if (gid === "mandala" || gid === "lattice") {
        const folds = seed.symmetry;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.18 * seed.spinDir);
        for (let f = 0; f < folds; f++) {
          ctx.save(); ctx.rotate((f / folds) * Math.PI * 2);
          ctx.beginPath(); ctx.moveTo(0, 0);
          for (let i = 1; i <= 14; i++) { const fr = i / 14; ctx.lineTo(fr * rad * 1.25, Math.sin(fr * 6 + t * 1.6) * (16 + mid * 34)); }
          strokeGlow(cols[f % 3], 1.4, 0.74);
          ctx.restore();
        }
        ctx.restore();
      } else if (gid === "grid") {
        const hy = H * 0.48;
        for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(cx + i * 16, hy); ctx.lineTo(cx + i * W * 0.24, H); strokeGlow(cols[Math.abs(i) % 3], 1.3, 0.55); }
        for (let r = 0; r < 7; r++) { const p = ((r / 7 + t * 0.22) % 1), y = hy + Math.pow(p, 2.0) * (H - hy); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); strokeGlow(cols[r % 3], 1.2 + p, 0.25 + p * 0.55); }
      } else {
        for (let r = 0; r < seed.ringCount; r++) {
          const rr = minD * (0.13 + r * 0.062) * (1 + sub * 0.12), tilt = 0.32 + 0.38 * Math.sin(t * 0.55 + r * 0.9), rot = t * (0.24 + r * 0.07) * (r % 2 === 0 ? 1 : -1) * seed.spinDir;
          ctx.beginPath(); ctx.ellipse(cx, cy, rr * 1.32, rr * tilt, rot, 0, Math.PI * 2); strokeGlow(cols[r % 3], 1.5, 0.76 - r * 0.07);
        }
      }

      // Layer 3: Particles
      const pN = Math.floor(seed.particles.length * Math.max(0.25, partScale));
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < pN; i++) {
        const pt = seed.particles[i];
        if (ptr.active) { const dx = ptr.x - pt.x, dy = ptr.y - pt.y, d2 = dx * dx + dy * dy + 0.005; if (d2 < 0.08) { pt.x += (dx * 0.002 - dy * 0.0015) / (d2 * 18); pt.y += (dy * 0.002 + dx * 0.0015) / (d2 * 18); } }
        pt.x = (pt.x + pt.vx * seed.flowFreq + Math.sin(t * 0.6 + pt.ph) * 0.00025 + 1) % 1;
        pt.y = (pt.y + pt.vy * (1 + bass * 1.3) + 1) % 1;
        ctx.fillStyle = cols[pt.ci]; ctx.globalAlpha = Math.min(0.92, (0.28 + 0.55 * Math.abs(Math.sin(t * 1.9 + pt.ph)) + air * 0.4) * 0.72);
        ctx.beginPath(); ctx.arc(pt.x * W, pt.y * H, pt.r * (1 + sub * 0.45), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    const PILLARS = [
      { label:"01 12 Worlds", title:"Zero-Bias 12-World Color Grammar (.021)", body:"Full 360° dark-luxury spectrum across 12 curated palettes with 3-step anti-repeat cryptographic memory so back-to-back launches look unmistakably different.", spec:"12 Color Worlds · PRIOVEX_RNG Anti-Repeat" },
      { label:"02 10 Geometries", title:"10 Procedural 60fps Visual Engines", body:"Composes 3D Warp Tunnels, Lissajous Knots, Phyllotaxis Galaxies, Chladni Plates, Catenary Harps, Sacred Mandalas, Gyroscopic Rings, Hyperbolic Grids, Flow Ribbons, and Prism Lattices.", spec:"10 Geometries × 4 Atmospheres × N-Fold Symmetry" },
      { label:"03 Starry Dust", title:"Turbo Hyperspace Starry Dust System", body:"Dedicated 3D perspective starfield accelerates smoothly from calm cosmic drift into blazing streaking Starry Dust during Turbo Mode and overdrive chains.", spec:"3D Perspective FOV · Dynamic Velocity Streaks" },
      { label:"04 60fps Clean GPU", title:"Zero-Lag Rendering Discipline", body:"Zero ctx.filter, zero backdrop-filter blur over canvases, zero per-frame shadowBlur, capped 1.5x DPR, and off-screen IntersectionObserver throttling.", spec:"60fps Capped DPR · 0% Idle CPU" }
    ];
    let modal = null, rafId = null, lastMs = 0, animT = 0, ap = 0, pSeed = null, demoStars = createStarfield(90);
    function syncDna() { if (!modal || !pSeed) return; modal.querySelector("#lxSeedHash").textContent = pSeed.hash; modal.querySelector("#lxDnaStrip").innerHTML = `<span class="lx-dna-chip">World: ${pSeed.harmony}</span><span class="lx-dna-chip">Field: ${pSeed.atmosphere}</span><span class="lx-dna-chip">Core: ${pSeed.geometry}</span><span class="lx-dna-chip">${pSeed.symmetry}-Fold</span>`; }
    function renderP() { const p = PILLARS[ap]; modal.querySelectorAll(".vx-p-btn").forEach((b, i) => b.classList.toggle("active", i === ap)); modal.querySelector("#lxDetailBox").innerHTML = `<strong>${p.title}</strong><p>${p.body}</p><span class="vx-spec-tag">${p.spec}</span>`; }
    function draw(now) {
      if (!modal || !modal.classList.contains("open") || document.hidden) { rafId = null; return; }
      rafId = requestAnimationFrame(draw); if (now - lastMs < 33) return; lastMs = now;
      const cv = modal.querySelector("#lxPreviewCanvas"), r = cv.getBoundingClientRect(); if (!r.width || !r.height || !pSeed) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (cv.width !== Math.floor(r.width * dpr)) { cv.width = Math.floor(r.width * dpr); cv.height = Math.floor(r.height * dpr); }
      const c = cv.getContext("2d", { alpha: false }); c.setTransform(dpr, 0, 0, dpr, 0, 0); animT += 0.032;
      const bg = c.createRadialGradient(r.width * 0.5, r.height * 0.5, 4, r.width * 0.5, r.height * 0.5, r.width * 0.72);
      bg.addColorStop(0, pSeed.palette.bg1); bg.addColorStop(1, pSeed.palette.bg2); c.fillStyle = bg; c.fillRect(0, 0, r.width, r.height);
      renderStarryDust(c, r.width, r.height, 0.032, 0.55, pSeed.palette, demoStars);
      render(c, r.width, r.height, animT, pSeed, { sub: 0.22 + 0.14 * Math.sin(animT * 1.8), mid: 0.22 + 0.12 * Math.cos(animT * 1.2) }, { bloom: 0.85, particles: 0.65 });
    }
    function openInfo(pIdx) {
      if (!modal) {
        modal = document.createElement("div"); modal.id = "pvxLumavexBackdrop"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
        modal.innerHTML = `<div class="vx-card" style="border-color:rgba(192,132,252,0.48);"><div class="vx-stage-wrap" style="height:140px;border-bottom-color:rgba(192,132,252,0.28);"><canvas id="lxPreviewCanvas"></canvas><div class="vx-stage-hud"><div class="vx-top-row"><span class="vx-chip" style="border-color:rgba(192,132,252,0.45);color:#e9d5ff;">ALGORITHMIC VISUAL ENGINE · v${ENGINE_VERSION}</span><button type="button" class="vx-close" id="lxCloseBtn">✕ Close</button></div><div class="vx-title-row"><h3 style="background:linear-gradient(90deg,#fdf2f8 0%,#f472b6 36%,#c084fc 68%,#38bdf8 100%);-webkit-background-clip:text;background-clip:text;color:transparent;">LUMAVEX&trade; <small style="font-size:12px;">v${ENGINE_VERSION}</small></h3><span class="vx-seed-readout" id="lxSeedHash" style="color:#e9d5ff;"></span></div></div></div><div class="vx-body"><p class="vx-lead"><strong style="color:#fff;">PRIOVEX LUMAVEX&trade; v${ENGINE_VERSION}</strong> pairs 12 full-spectrum color worlds, 10 procedural 60fps geometry engines, and hyperspace Starry Dust for zero-bias visual variety on every startup.</p><div class="lx-dna-strip" id="lxDnaStrip"></div><div class="vx-pillars-bar">${PILLARS.map((p, i) => `<button type="button" class="vx-p-btn${i===0?" active":""}" data-lxp="${i}">${p.label}</button>`).join("")}</div><div class="vx-detail-box" id="lxDetailBox" style="border-color:rgba(192,132,252,0.24);"></div><div class="vx-foot-actions"><button type="button" class="vx-roll-btn" id="lxMutateBtn" style="border-color:rgba(192,132,252,0.6);background:rgba(192,132,252,0.16);color:#f3e8ff;">&#8635; Mutate Live Visual Seed</button><a href="${BASE}/game-aether.html" class="vx-launch-btn" style="background:linear-gradient(135deg,#c084fc,#38bdf8);">Play Aether &rarr;</a></div><div class="vx-ip-line">LUMAVEX&trade; v${ENGINE_VERSION} is proprietary visual technology of PRIOVEX&trade; / PRIOVEX | LABS&trade;.</div></div></div>`;
        document.body.appendChild(modal);
        const close = () => { modal.classList.remove("open"); if (rafId) { cancelAnimationFrame(rafId); rafId = null; } };
        modal.querySelector("#lxCloseBtn").addEventListener("click", close);
        modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
        modal.querySelector("#lxMutateBtn").addEventListener("click", () => { pSeed = createSeed(); syncDna(); if (window.PRIOVEX_TACTILE) window.PRIOVEX_TACTILE.pulse("light"); });
        modal.querySelectorAll(".vx-p-btn").forEach((b) => b.addEventListener("click", () => { ap = Number(b.dataset.lxp) || 0; renderP(); }));
        window.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) close(); });
      }
      if (typeof pIdx === "number") ap = pIdx;
      pSeed = createSeed(); syncDna(); renderP(); modal.classList.add("open");
      if (!rafId) rafId = requestAnimationFrame(draw);
    }

    return { version: ENGINE_VERSION, WORLDS, GEOMETRIES, createSeed, createStudioVariation, createStarfield, renderStarryDust, render, openInfo };
  })();

  // Signature 30fps Card Previews (0% CPU Off-Screen)
  function attachLiveCardPreview(canvas, theme, accent, accent2) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    let visible = false, rafId = null, lastMs = 0, t = Math.random() * 12, cw = 320, ch = 160;
    const miniStars = theme === "aether" ? window.PRIOVEX_LUMAVEX.createStarfield(56) : null;
    function fit() { const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return; cw = r.width; ch = r.height; const dpr = Math.min(window.devicePixelRatio || 1, 1.25); canvas.width = Math.floor(cw * dpr); canvas.height = Math.floor(ch * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function draw(now) {
      if (!visible || document.hidden) { rafId = null; return; }
      rafId = requestAnimationFrame(draw); if (now - lastMs < 33) return; lastMs = now; t += 0.03;
      const w = cw, h = ch, cx = w * 0.5, cy = h * 0.5, col1 = accent || "#38bdf8", col2 = accent2 || "#c084fc";
      const bg = ctx.createRadialGradient(cx, cy, 6, cx, cy, w * 0.72);
      bg.addColorStop(0, theme === "spruce" ? "#5c2f0e" : (theme === "velvet" ? "#241628" : (theme === "nullspace" ? "#1b0d30" : "#0b1a36")));
      bg.addColorStop(1, "#03060e"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      if (theme === "aether") {
        window.PRIOVEX_LUMAVEX.renderStarryDust(ctx, w, h, 0.033, 0.75, { p1: "#22d3ee", p2: "#a855f7", p3: "#fde68a" }, miniStars, cx, cy);
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < 8; i++) {
          const p = ((i / 8 + t * 0.16) % 1), rad = 10 + Math.pow(p, 1.6) * Math.max(w, h) * 0.52;
          ctx.strokeStyle = i % 2 === 0 ? "#22d3ee" : "#a855f7"; ctx.globalAlpha = (1 - p) * 0.85; ctx.lineWidth = 1.6 + p * 2.2;
          ctx.beginPath();
          for (let s = 0; s <= 6; s++) { const a = (s / 6) * Math.PI * 2 + t * 0.35 + p * 0.4; const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad * 0.76; s === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
          ctx.stroke();
        }
        // Delta craft silhouette
        ctx.fillStyle = "#fff"; ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.moveTo(cx, cy + 16); ctx.lineTo(cx + 12, cy + 28); ctx.lineTo(cx, cy + 24); ctx.lineTo(cx - 12, cy + 28); ctx.closePath(); ctx.fill();
        ctx.restore();
        return;
      }
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      if (theme === "nullspace") {
        ctx.strokeStyle = "rgba(168,85,247,0.34)"; ctx.lineWidth = 1.2;
        for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.arc(cx, cy, i * 24, 0, Math.PI * 2); ctx.stroke(); }
        for (let k = 0; k < 6; k++) { const a = t * (0.9 + k * 0.15) + k * 1.05, rr = 24 + (k % 3) * 26; ctx.fillStyle = k % 2 === 0 ? "#38bdf8" : "#f5a642"; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rr * 1.4, cy + Math.sin(a) * rr * 0.72, 3.6, 0, Math.PI * 2); ctx.fill(); }
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
      } else if (theme === "pulsedrift") {
        for (let r = 0; r < 3; r++) { ctx.strokeStyle = r % 2 === 0 ? "rgba(56,189,248,0.36)" : "rgba(192,132,252,0.32)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, cy, 34 + r * 28, 18 + r * 14, t * 0.25 * (r % 2 ? -1 : 1), 0, Math.PI * 2); ctx.stroke(); }
        const px = cx + Math.cos(t * 1.4) * (w * 0.22), py = cy + Math.sin(t * 2.1) * (h * 0.24); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
      } else if (theme === "cathedral") {
        for (let i = 0; i < 7; i++) { const z = ((i / 7 - t * 0.08) % 1 + 1) % 1, p = Math.pow(1 - z, 2.0), hw = 18 + p * w * 0.52; ctx.strokeStyle = `rgba(56,189,248,${(0.18 + p * 0.72).toFixed(2)})`; ctx.lineWidth = 1.2 + p * 2; ctx.beginPath(); ctx.moveTo(cx - hw, h); ctx.lineTo(cx - hw, cy - p * h * 0.18); ctx.quadraticCurveTo(cx, cy - 34 - p * h * 0.42, cx + hw, cy - p * h * 0.18); ctx.lineTo(cx + hw, h); ctx.stroke(); }
      } else if (theme === "highway") {
        const hy = h * 0.44; [-2, -1, 0, 1, 2].forEach((off, idx) => { ctx.beginPath(); ctx.moveTo(cx + off * 4, hy); ctx.lineTo(cx + off * w * 0.38, h); ctx.strokeStyle = (idx === 0 || idx === 4) ? "rgba(255,146,43,0.65)" : "rgba(34,230,255,0.52)"; ctx.lineWidth = 1.5; ctx.stroke(); });
      } else if (theme === "spruce") {
        for (let s = 0; s < 4; s++) { const sx = cx + (s - 1.5) * 18; ctx.beginPath(); for (let y = 0; y <= h; y += 8) { const yn = y / h, disp = Math.sin(yn * Math.PI * (2 + s) + t * (8 + s * 2)) * 6 * Math.sin(yn * Math.PI); if (y === 0) ctx.moveTo(sx + disp, y); else ctx.lineTo(sx + disp, y); } ctx.strokeStyle = "#ffe8bc"; ctx.lineWidth = 1.8 - s * 0.2; ctx.stroke(); }
      } else {
        for (let l = 0; l < 5; l++) { ctx.beginPath(); for (let x = 0; x <= w; x += 8) { const nx = x / w, y = h * (0.24 + l * 0.13) + Math.sin(nx * (6 + l * 2) + t * (1.2 + l * 0.22)) * 18 * Math.sin(nx * Math.PI); if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.strokeStyle = l % 2 === 0 ? col1 : col2; ctx.lineWidth = l === 0 ? 2.2 : 1.4; ctx.stroke(); }
      }
      ctx.restore();
    }
    if ("IntersectionObserver" in window) { new IntersectionObserver((es) => { visible = !!(es[0] && es[0].isIntersecting); if (visible) { fit(); if (!rafId) rafId = requestAnimationFrame(draw); } }, { threshold: 0.04 }).observe(canvas); }
    else { visible = true; fit(); rafId = requestAnimationFrame(draw); }
    document.addEventListener("visibilitychange", () => { if (!document.hidden && visible && !rafId) rafId = requestAnimationFrame(draw); });
  }
  window.PRIOVEX_PREVIEW = { attach: attachLiveCardPreview };

  // Registry, Fullscreen, Tutorial, Tactile, Legal, Telemetry
  async function loadRegistry() { try { const r = await fetch(BASE + "/apps-registry.json", { cache: "no-cache" }); if (r.ok) { const d = await r.json(); if (d && Array.isArray(d.apps)) return d; } } catch (e) {} return FALLBACK_REGISTRY; }
  function toggleFullscreen(el) { const doc = document, target = el || doc.documentElement; if (!doc.fullscreenElement && !doc.webkitFullscreenElement) { if (target.requestFullscreen) target.requestFullscreen().catch(() => {}); else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen(); } else { if (doc.exitFullscreen) doc.exitFullscreen().catch(() => {}); else if (doc.webkitExitFullscreen) doc.webkitExitFullscreen(); } }
  function createTutorialController(appMeta) {
    const steps = (appMeta && Array.isArray(appMeta.tutorial) && appMeta.tutorial.length) ? appMeta.tutorial : [{ title: (appMeta && appMeta.title) || "PRIOVEX | LABS", body: "Powered by VEXORA™ v0.021 and LUMAVEX™ v0.021." }];
    let idx = 0, backdrop = document.getElementById("pvxTutorialBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div"); backdrop.id = "pvxTutorialBackdrop"; backdrop.setAttribute("role", "dialog"); backdrop.setAttribute("aria-modal", "true");
      backdrop.innerHTML = `<div class="pvx-tut-card"><div class="pvx-tut-top"><a class="pvx-tut-brand" href="${HOME_HREF}" target="_top"><img src="${LOGO_WIDE_SRC}" alt="PRIOVEX | LABS" /></a><span class="pvx-tut-step-badge" id="pvxTutStepBadge">1 / 1</span></div><h3 class="pvx-tut-title" id="pvxTutTitle"></h3><p class="pvx-tut-body" id="pvxTutBody"></p><div class="pvx-tut-dots" id="pvxTutDots"></div><div class="pvx-tut-actions"><button type="button" class="pvx-tut-btn" id="pvxTutSkip">✕ Close</button><div style="display:flex;gap:8px;"><button type="button" class="pvx-tut-btn" id="pvxTutPrev">Back</button><button type="button" class="pvx-tut-btn primary" id="pvxTutNext">Next</button></div></div></div>`;
      document.body.appendChild(backdrop);
    }
    const render = () => { const s = steps[idx]; document.getElementById("pvxTutTitle").textContent = s.title; document.getElementById("pvxTutBody").textContent = s.body; document.getElementById("pvxTutStepBadge").textContent = `${idx + 1} / ${steps.length}`; const dots = document.getElementById("pvxTutDots"); dots.innerHTML = ""; steps.forEach((_, i) => { const d = document.createElement("span"); d.className = "pvx-tut-dot" + (i <= idx ? " active" : ""); dots.appendChild(d); }); document.getElementById("pvxTutPrev").disabled = idx === 0; document.getElementById("pvxTutNext").textContent = idx === steps.length - 1 ? "Done" : "Next"; };
    const close = () => { backdrop.classList.remove("open"); };
    const open = (s) => { idx = typeof s === "number" ? s : 0; render(); backdrop.classList.add("open"); };
    document.getElementById("pvxTutPrev").onclick = () => { if (idx > 0) { idx--; render(); } };
    document.getElementById("pvxTutNext").onclick = () => { if (idx < steps.length - 1) { idx++; render(); } else close(); };
    document.getElementById("pvxTutSkip").onclick = close;
    backdrop.onclick = (e) => { if (e.target === backdrop) close(); };
    return { open, close };
  }

  let _tacCtx = null, _tacAudioOn = false;
  function tactilePulse(kind) {
    try { if (navigator.vibrate) navigator.vibrate(kind === "heavy" ? 16 : 8); } catch (e) {}
    if (!_tacAudioOn) return;
    try { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; if (!_tacCtx) _tacCtx = new AC(); if (_tacCtx.state === "suspended" || _tacCtx.state === "interrupted") _tacCtx.resume(); const now = _tacCtx.currentTime, o = _tacCtx.createOscillator(), g = _tacCtx.createGain(); o.type = "sine"; o.frequency.setValueAtTime(kind === "heavy" ? 118 : 165, now); o.frequency.exponentialRampToValueAtTime(52, now + 0.04); g.gain.setValueAtTime(0.05, now); g.gain.exponentialRampToValueAtTime(0.0008, now + 0.045); o.connect(g).connect(_tacCtx.destination); o.start(now); o.stop(now + 0.05); } catch (e) {}
  }

  function openLegalModal() {
    let modal = document.getElementById("pvxLegalBackdrop");
    if (!modal) {
      modal = document.createElement("div"); modal.id = "pvxLegalBackdrop"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
      modal.style.cssText = "position:fixed;inset:0;z-index:100001;background:rgba(2,6,14,0.88);display:flex;align-items:center;justify-content:center;padding:18px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;";
      modal.innerHTML = `<div style="width:min(540px,100%);max-height:85vh;overflow-y:auto;background:linear-gradient(155deg,#0d1628 0%,#060b16 100%);border:1px solid rgba(56,189,248,0.34);border-radius:18px;padding:22px;color:#e6f3ff;box-shadow:0 24px 64px rgba(0,0,0,0.75);"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;"><strong style="font-size:0.95rem;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;">Legal, Intellectual Property &amp; Disclaimers</strong><button type="button" id="pvxLegalClose" style="background:rgba(15,23,42,0.9);border:1px solid rgba(148,163,184,0.28);color:#e2e8f0;border-radius:999px;padding:5px 12px;font-size:0.78rem;font-weight:700;cursor:pointer;">✕ Close</button></div><div style="font-size:0.83rem;line-height:1.62;color:#cbd5e1;display:flex;flex-direction:column;gap:11px;"><p><strong style="color:#f8fafc;">1. Ownership &amp; Copyright:</strong> &copy; 2026 PRIOVEX&trade; / PRIOVEX | LABS&trade;. All rights reserved worldwide. VEXORA&trade; v${ENGINE_VERSION} Audio Engine, LUMAVEX&trade; v${ENGINE_VERSION} Visual Engine, Aether&trade;, Nullspace&trade;, Pulse Drift&trade;, Velvet Voltage&trade;, The Sunken Nave&trade;, Night Current&trade;, Inside the Spruce&trade;, and all source code and assets are protected under U.S. and international copyright law.</p><p><strong style="color:#f8fafc;">2. Non-Advisory &amp; Safety Notice:</strong> Financial tools under markets.priovex.app are strictly informational. Use comfortable volume and stop if you experience light sensitivity. Provided &ldquo;AS IS&rdquo;. See <a href="${BASE}/privacy.html" style="color:#38bdf8;text-decoration:underline;">Privacy Policy</a>.</p></div></div>`;
      document.body.appendChild(modal);
      modal.querySelector("#pvxLegalClose").addEventListener("click", () => { modal.style.display = "none"; });
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
    } else { modal.style.display = "flex"; }
  }

  let _telPanel = null, _telRaf = null, _telOpen = false, _frames = 0, _lastTick = performance.now(), _fps = 60;
  function toggleTelemetryDrawer() {
    if (!_telPanel) {
      _telPanel = document.createElement("aside");
      _telPanel.style.cssText = "position:fixed;bottom:14px;right:14px;z-index:99995;width:min(315px,calc(100vw - 28px));background:rgba(5,11,22,0.96);border:1px solid rgba(56,189,248,0.38);border-radius:14px;padding:12px 14px;color:#e2f3ff;font-family:ui-monospace,monospace;font-size:11.5px;display:none;";
      _telPanel.innerHTML = `<div style="display:flex;justify-content:space-between;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid rgba(56,189,248,0.18);"><span style="color:#38bdf8;font-weight:800;">PRIOVEX TELEMETRY</span><button type="button" id="pvxTelClose" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:14px;">&times;</button></div><div id="pvxTelBody" style="display:grid;grid-template-columns:1fr 1fr;gap:6px 10px;"></div>`;
      document.body.appendChild(_telPanel);
      _telPanel.querySelector("#pvxTelClose").addEventListener("click", toggleTelemetryDrawer);
    }
    _telOpen = !_telOpen; _telPanel.style.display = _telOpen ? "block" : "none";
    if (_telOpen) {
      _frames = 0; _lastTick = performance.now();
      const step = (now) => {
        if (!_telOpen) { _telRaf = null; return; }
        _frames++;
        if (now - _lastTick >= 500) {
          _fps = Math.round((_frames * 1000) / (now - _lastTick)); _frames = 0; _lastTick = now;
          const body = document.getElementById("pvxTelBody");
          if (body) body.innerHTML = `<div>FPS: <strong style="color:#22d3ee;">${_fps}</strong></div><div>SITE: <strong style="color:#34d399;">v${CORE_VERSION}</strong></div><div>VEXORA: <strong style="color:#f5a642;">v${ENGINE_VERSION}</strong></div><div>LUMAVEX: <strong style="color:#c084fc;">v${ENGINE_VERSION}</strong></div><div>LANG: <strong>${window.PRIOVEX_I18N.getLang().toUpperCase()}</strong></div><div>SCORES: <strong>${window.PRIOVEX_SCORES.getSitewideTotal().toLocaleString()}</strong></div>`;
        }
        _telRaf = requestAnimationFrame(step);
      };
      _telRaf = requestAnimationFrame(step);
    } else if (_telRaf) { cancelAnimationFrame(_telRaf); _telRaf = null; }
  }

  window.PRIOVEX_TACTILE = { pulse: tactilePulse, setAudio: (on) => { _tacAudioOn = !!on; return _tacAudioOn; }, isAudioOn: () => _tacAudioOn, openLegal: openLegalModal, toggleTelemetry: toggleTelemetryDrawer };
  window.addEventListener("keydown", (e) => { if (e.ctrlKey && e.shiftKey && (e.key === "T" || e.key === "t")) { e.preventDefault(); toggleTelemetryDrawer(); } });

  async function bootCore() {
    let _pressedEl = null;
    document.addEventListener("pointerdown", (e) => {
      const hit = e.target.closest("button, a, [role='button'], .studio-card, .pg-card, .game-card, .monkey-stage-card, [data-vexora-info], [data-lumavex-info], [data-pvx-scores]");
      if (hit) { _pressedEl = hit; hit.classList.add("pvx-tac-pressed"); tactilePulse(hit.classList.contains("btn-primary") || hit.classList.contains("monkey-stage-card") ? "heavy" : "light"); }
    }, { passive: true });
    const releasePress = () => { if (_pressedEl) { _pressedEl.classList.remove("pvx-tac-pressed"); _pressedEl = null; } };
    window.addEventListener("pointerup", releasePress, { passive: true });
    window.addEventListener("pointercancel", releasePress, { passive: true });

    document.addEventListener("click", (e) => {
      const vx = e.target.closest("[data-vexora-info]");
      if (vx && window.PRIOVEX_VEXORA) { e.preventDefault(); e.stopPropagation(); window.PRIOVEX_VEXORA.openInfo(); return; }
      const lx = e.target.closest("[data-lumavex-info]");
      if (lx && window.PRIOVEX_LUMAVEX) { e.preventDefault(); e.stopPropagation(); window.PRIOVEX_LUMAVEX.openInfo(); return; }
      const sc = e.target.closest("[data-pvx-scores]");
      if (sc && window.PRIOVEX_SCORES) { e.preventDefault(); e.stopPropagation(); window.PRIOVEX_SCORES.openLeaderboard(sc.getAttribute("data-pvx-scores") || "all"); return; }
      const fs = e.target.closest("[data-pvx-fullscreen]");
      if (fs) { e.preventDefault(); toggleFullscreen(null); return; }
      const ex = e.target.closest("[data-pvx-exit]");
      if (ex) { e.preventDefault(); exitToHub(ex.getAttribute("data-pvx-exit") || EXIT_HREF); }
    });
    document.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && document.activeElement) {
        if (document.activeElement.hasAttribute("data-vexora-info")) { e.preventDefault(); window.PRIOVEX_VEXORA.openInfo(); }
        else if (document.activeElement.hasAttribute("data-lumavex-info")) { e.preventDefault(); window.PRIOVEX_LUMAVEX.openInfo(); }
      }
    });

    injectCoreStyles();
    hydrateBrandAssets();

    const langSlot = document.getElementById("priovexLangSlot");
    if (langSlot && !langSlot.querySelector(".pvx-lang-sel")) langSlot.appendChild(window.PRIOVEX_I18N.buildLangSelect());

    let reg = FALLBACK_REGISTRY;
    const getCatalog = () => (reg.apps || []).concat(reg.games || []);
    window.PRIOVEX_HUB = {
      version: CORE_VERSION, engineVersion: ENGINE_VERSION,
      registry: reg, loadRegistry, toggleFullscreen, exitToHub,
      openTutorialFor: (id) => { const f = getCatalog().find((a) => a.id === id); createTutorialController(f || { title: "PRIOVEX | LABS" }).open(0); }
    };

    const cs = document.querySelector("script[data-pvx-app]");
    const appId = cs ? cs.getAttribute("data-pvx-app") : null;
    const hasUnifiedBar = !!document.getElementById("pvxUnifiedBar");

    if (appId && appId !== "hub") {
      const meta = getCatalog().find((a) => a.id === appId || ("pg-" + a.id) === appId) || { id: appId, title: document.title };
      const tut = createTutorialController(meta);
      window.PRIOVEX_HUB.openTutorial = () => tut.open(0);
      const ubGuide = document.getElementById("pvxUbGuideBtn");
      if (ubGuide) ubGuide.addEventListener("click", () => tut.open(0));

      if (!hasUnifiedBar && !appId.startsWith("pg-")) {
        const slot = document.getElementById("priovexCoreSlot");
        const group = document.createElement("div");
        group.className = slot ? "pvx-core-slot-group" : "pvx-core-floating-bar";
        group.appendChild(window.PRIOVEX_I18N.buildLangSelect());
        if (IS_GAME_FLAT || IS_GAMES_SUB) {
          const sBtn = document.createElement("button"); sBtn.type = "button"; sBtn.className = "pvx-core-btn pvx-score-btn"; sBtn.innerHTML = "&#127942; Scores"; sBtn.setAttribute("data-pvx-scores", appId); group.appendChild(sBtn);
        }
        const gBtn = document.createElement("button"); gBtn.type = "button"; gBtn.className = "pvx-core-btn"; gBtn.textContent = "? Guide"; gBtn.onclick = () => tut.open(0); group.appendChild(gBtn);
        const fBtn = document.createElement("button"); fBtn.type = "button"; fBtn.className = "pvx-core-btn"; fBtn.innerHTML = "&#x26F6; Full"; fBtn.onclick = () => toggleFullscreen(null); group.appendChild(fBtn);
        const xBtn = document.createElement("button"); xBtn.type = "button"; xBtn.className = "pvx-core-btn pvx-exit-btn"; xBtn.innerHTML = "&#10005; Exit"; xBtn.onclick = () => exitToHub(EXIT_HREF); group.appendChild(xBtn);
        if (slot) slot.appendChild(group); else document.body.appendChild(group);
      }
    }

    document.dispatchEvent(new CustomEvent("priovex:ready", { detail: reg }));
    window.PRIOVEX_I18N.autoDetect().catch(() => {});
    loadRegistry().then((fresh) => {
      if (fresh && Array.isArray(fresh.apps) && fresh.hubVersion !== reg.hubVersion) {
        reg = fresh; window.PRIOVEX_HUB.registry = fresh;
        document.dispatchEvent(new CustomEvent("priovex:ready", { detail: fresh }));
      }
    }).catch(() => {});
  }

  window.PRIOVEX_HUB = {
    version: CORE_VERSION, engineVersion: ENGINE_VERSION, registry: FALLBACK_REGISTRY,
    loadRegistry, toggleFullscreen, exitToHub,
    openTutorialFor: (id) => { const f = (FALLBACK_REGISTRY.apps || []).concat(FALLBACK_REGISTRY.games || []).find((a) => a.id === id); createTutorialController(f || { title: "PRIOVEX | LABS" }).open(0); }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootCore);
  else bootCore();
})();
