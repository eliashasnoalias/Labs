/* ============================================================================
 * PRIOVEX | LABS — Global Patch Core (priovex-core.js)
 * Update THIS single file to patch branding, tutorials, fullscreen controls,
 * and hub navigation across every published standalone app simultaneously.
 * ============================================================================ */
(function () {
  "use strict";

  const FALLBACK_REGISTRY = {"hubVersion": "4.0.0", "brand": {"name": "PRIOVEX | LABS", "url": "https://labs.priovex.app", "tagline": "Touch · Sound · Visuals"}, "apps": [{"id": "sunken-nave", "title": "THE SUNKEN NAVE", "subtitle": "Submerged Gothic Cathedral · Octobass-Cello & Hydro-Organ Studio", "category": "3D Binaural Studio", "file": "sunken-nave.html", "featured": true, "badge": "Flagship · 3D Cathedral · 10-Stem", "bpm": "118–132 BPM", "accent": "#22d3ee", "accentSecondary": "#818cf8", "description": "Zero-dependency 3D submerged gothic cathedral visualizer powered by an Octobass-Cello hybrid & Hydro-Organ physical modeling engine, 4 dark techno kits, 120 Hz LR4 mono sub + M/S widening, lossless WAV/Video recorder, and IndexedDB Sample Vault.", "tags": ["Octobass-Cello", "Hydro-Organ", "HRTF 3D", "Dark Techno", "WAV + Video Rec"], "tutorial": [{"title": "Welcome to The Sunken Nave", "body": "Put on headphones for true 3D HRTF binaural depth. Tap PLAY in the top transport bar to awaken the submerged cathedral engine and its 10 mixable stems."}, {"title": "Explore the 3D Flooded Cathedral", "body": "Drag anywhere across the cathedral canvas to steer your camera through the gothic arches. Tap Zen to hide the HUD for pure visual immersion (press Esc or Show HUD to return)."}, {"title": "Shape Sound Across 4 Console Tabs", "body": "Use 10-Stem Mixer to solo/mute or orbit stems in 3D space (including Octobass Sub, Cello Hybrid, and Hydro-Organ). Open FX & Touch XY to modulate submersion depth and beat-synced gating, or trigger the 6 one-shot pads."}, {"title": "Rooms, Mastering, Recording & Vault", "body": "Switch between 4 procedural stereo convolver rooms and dial in 120 Hz mono sub + M/S stereo width. Hit REC to export Lossless WAV or synchronized 3D Video+Audio, and save takes directly into the persistent Sample Vault."}]}, {"id": "night-current", "title": "NIGHT CURRENT", "subtitle": "3D Binaural Doppler Velocity Studio", "category": "3D Binaural Studio", "file": "night-current.html", "featured": true, "badge": "3D Doppler · HRTF · 10-Stem", "bpm": "134–174 BPM", "accent": "#22e6ff", "accentSecondary": "#ff922b", "description": "Full-screen 3D nocturnal highway visual engine with 10-stem mixer, Cello legato lead, 4 DnB / UKG / Breakbeat groove kits, Touch XY Doppler velocity & beat-slicer, 120 Hz LR4 M/S mastering, WAV/Video capture, and Sample Vault.", "tags": ["Liquid DnB", "Doppler HRTF", "Cello Legato", "Touch XY", "WAV + Video Rec"], "tutorial": [{"title": "Welcome to Night Current", "body": "Headphones recommended. Tap PLAY to ignite the nocturnal highway engine, then switch between Liquid DnB (174), Deep Roller (172), Nocturnal UKG (134), and Cinematic Breakbeat (140)."}, {"title": "3D Highway & Doppler Orbit", "body": "Drag on the wet asphalt canvas to tilt and yaw the camera. In the 10-Stem Mixer, toggle 3D on individual stems to send them orbiting around your head via HRTF spatialization."}, {"title": "Touch XY & One-Shot Pads", "body": "Open FX & Touch XY to sweep Doppler fly-by speed (X) and beat-synced slicing (Y). Toggle Hold/Latch to lock a slicer pattern, or hit the 6 kinetic one-shot pads for sirens, Amen rolls, and cello glissandos."}, {"title": "Mastering & Recording Suite", "body": "Fine-tune stereo width (>120 Hz), mono sub pressure (<120 Hz), and 4 convolver rooms. Record Lossless Stereo WAV or Canvas Video + Audio and store takes in your local IndexedDB Sample Vault."}]}, {"id": "binaural-lab", "title": "HARMONIC FIELD STUDIO", "subtitle": "Tactile Stereo Binaural Frequency & Wave Lab", "category": "Binaural Tool", "file": "index.html#interactive-lab", "featured": true, "badge": "Interactive · Delta to Gamma", "bpm": "Free-Flow", "accent": "#38bdf8", "accentSecondary": "#0ea5e9", "description": "Touch-reactive stereo binaural carrier studio right on the PRIOVEX | LABS home deck. Sculpt Delta (2 Hz), Theta (6 Hz), Alpha (10 Hz), and Gamma (40 Hz) entrainment fields with bowed harmonics and instant touch ripples.", "tags": ["Binaural Beats", "Touch Ripples", "Zero-Dependency", "Instant Play"], "tutorial": [{"title": "Enable Sound & Touch Anywhere", "body": "Tap Launch Interactive Lab or Sound On in the header. Every tap or drag across the stage emits spatial harmonic ripples tuned to your carrier frequency."}, {"title": "Dial In Your Wave State", "body": "Choose Delta (2 Hz), Theta (6 Hz), Alpha (10 Hz), or Gamma (40 Hz) stereo phase differentials and adjust the carrier slider from 136 Hz to 432 Hz."}]}]};

  const BRAND_SVG = `
    <svg class="pvx-core-svg" viewBox="0 0 100 108" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="pvxCoreBlue" x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stop-color="#c2f3ff"/>
          <stop offset="34%" stop-color="#5cc8f5"/>
          <stop offset="72%" stop-color="#1e7eb0"/>
          <stop offset="100%" stop-color="#4bb8e8"/>
        </linearGradient>
      </defs>
      <polygon points="50,8 90,31 90,77 50,100 10,77 10,31" fill="rgba(6,16,24,0.75)" stroke="url(#pvxCoreBlue)" stroke-width="6.5"/>
      <g fill="none" stroke="url(#pvxCoreBlue)" stroke-width="3.6" stroke-linecap="round">
        <path d="M 40 34 Q 50 28.5 60 34"/>
        <path d="M 33.5 27 Q 50 18.5 66.5 27"/>
        <path d="M 28.5 47.5 Q 23.5 60 34 72"/>
        <path d="M 71.5 47.5 Q 76.5 60 66 72"/>
      </g>
      <path d="M 28.5 38.5 L 39 38.5 L 50 66 L 61 38.5 L 71.5 38.5 L 54.5 80.5 L 45.5 80.5 Z" fill="url(#pvxCoreBlue)"/>
    </svg>
  `;

  function injectCoreStyles() {
    if (document.getElementById("pvx-core-styles")) return;
    const style = document.createElement("style");
    style.id = "pvx-core-styles";
    style.textContent = `
      .pvx-core-slot-group {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .pvx-core-btn {
        appearance: none;
        border: 1px solid rgba(56, 189, 248, 0.34);
        background: rgba(9, 17, 32, 0.9);
        color: #e2f3ff;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 0.72rem;
        font-weight: 700;
        padding: 5px 10px;
        border-radius: 8px;
        cursor: pointer;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        transition: all 0.16s ease;
      }
      .pvx-core-btn:hover {
        border-color: #38bdf8;
        background: rgba(16, 34, 62, 0.96);
        color: #ffffff;
      }
      .pvx-core-btn.pvx-guide-pulse {
        border-color: rgba(56, 189, 248, 0.72);
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.32);
      }
      .pvx-core-floating-bar {
        position: fixed;
        top: 12px;
        right: 12px;
        z-index: 99990;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 5px 8px;
        border-radius: 12px;
        background: rgba(6, 12, 24, 0.9);
        border: 1px solid rgba(56, 189, 248, 0.34);
        backdrop-filter: blur(12px);
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.55);
      }
      .pvx-core-brand-mini {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        text-decoration: none;
        color: #f1f5f9;
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.12em;
        padding-right: 4px;
      }
      .pvx-core-svg {
        width: 22px;
        height: 24px;
        display: block;
      }
      /* Tutorial Modal */
      #pvxTutorialBackdrop {
        position: fixed;
        inset: 0;
        z-index: 100000;
        background: rgba(2, 6, 14, 0.8);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 18px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      #pvxTutorialBackdrop.open {
        display: flex;
      }
      .pvx-tut-card {
        width: min(470px, 100%);
        background: linear-gradient(155deg, #0d1628 0%, #070c17 100%);
        border: 1px solid rgba(56, 189, 248, 0.36);
        border-radius: 18px;
        padding: 22px;
        color: #eaf6ff;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.72);
      }
      .pvx-tut-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 14px;
      }
      .pvx-tut-brand {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.14em;
        color: #38bdf8;
        text-transform: uppercase;
        text-decoration: none;
      }
      .pvx-tut-step-badge {
        font-size: 0.7rem;
        font-weight: 700;
        color: #94a3b8;
        background: rgba(56, 189, 248, 0.1);
        border: 1px solid rgba(56, 189, 248, 0.2);
        padding: 3px 9px;
        border-radius: 999px;
      }
      .pvx-tut-title {
        font-size: 1.18rem;
        font-weight: 800;
        margin-bottom: 10px;
        letter-spacing: -0.01em;
      }
      .pvx-tut-body {
        font-size: 0.9rem;
        line-height: 1.58;
        color: #cbd5e1;
        margin-bottom: 18px;
      }
      .pvx-tut-dots {
        display: flex;
        gap: 6px;
        margin-bottom: 18px;
      }
      .pvx-tut-dot {
        height: 4px;
        flex: 1;
        border-radius: 4px;
        background: rgba(148, 163, 184, 0.22);
        transition: background 0.2s ease;
      }
      .pvx-tut-dot.active {
        background: #38bdf8;
      }
      .pvx-tut-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .pvx-tut-btn {
        appearance: none;
        border: 1px solid rgba(148, 163, 184, 0.24);
        background: rgba(15, 23, 42, 0.86);
        color: #e2e8f0;
        padding: 8px 14px;
        border-radius: 999px;
        font-size: 0.8rem;
        font-weight: 700;
        cursor: pointer;
      }
      .pvx-tut-btn.primary {
        background: linear-gradient(135deg, #1d9bf0, #0ea5e9);
        border-color: #38bdf8;
        color: #ffffff;
      }
      .pvx-tut-btn:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }
    `;
    document.head.appendChild(style);
  }

  async function loadRegistry() {
    try {
      const res = await fetch("./apps-registry.json", { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (data && Array.isArray(data.apps)) return data;
    } catch (e) {
      // Offline / file:// fallback
    }
    return FALLBACK_REGISTRY;
  }

  function toggleFullscreen() {
    const doc = document;
    const el = doc.documentElement;
    if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
      if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    } else {
      if (doc.exitFullscreen) doc.exitFullscreen().catch(function () {});
      else if (doc.webkitExitFullscreen) doc.webkitExitFullscreen();
    }
  }

  function createTutorialController(appMeta) {
    const steps = (appMeta && Array.isArray(appMeta.tutorial) && appMeta.tutorial.length)
      ? appMeta.tutorial
      : [
          {
            title: (appMeta && appMeta.title) ? appMeta.title : "PRIOVEX | LABS Interactive App",
            body: "Use headphones for full stereo spatial depth. Tap Play or interact directly with the canvas to start sound and visuals."
          },
          {
            title: "Fullscreen & Standalone Mode",
            body: "Use the Fullscreen button anytime for edge-to-edge immersion, or tap the PRIOVEX | LABS logo to jump back to the Featured Apps Hub."
          }
        ];

    let idx = 0;
    let backdrop = document.getElementById("pvxTutorialBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "pvxTutorialBackdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      backdrop.innerHTML = `
        <div class="pvx-tut-card">
          <div class="pvx-tut-top">
            <a class="pvx-tut-brand" href="https://labs.priovex.app" target="_blank" rel="noopener noreferrer">
              ${BRAND_SVG}
              <span>PRIOVEX | LABS GUIDE</span>
            </a>
            <span class="pvx-tut-step-badge" id="pvxTutStepBadge">1 / 1</span>
          </div>
          <h3 class="pvx-tut-title" id="pvxTutTitle"></h3>
          <p class="pvx-tut-body" id="pvxTutBody"></p>
          <div class="pvx-tut-dots" id="pvxTutDots"></div>
          <div class="pvx-tut-actions">
            <button type="button" class="pvx-tut-btn" id="pvxTutSkip">Close</button>
            <div style="display:flex;gap:8px;">
              <button type="button" class="pvx-tut-btn" id="pvxTutPrev">Back</button>
              <button type="button" class="pvx-tut-btn primary" id="pvxTutNext">Next</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);
    }

    const titleEl = document.getElementById("pvxTutTitle");
    const bodyEl = document.getElementById("pvxTutBody");
    const badgeEl = document.getElementById("pvxTutStepBadge");
    const dotsEl = document.getElementById("pvxTutDots");
    const prevBtn = document.getElementById("pvxTutPrev");
    const nextBtn = document.getElementById("pvxTutNext");
    const skipBtn = document.getElementById("pvxTutSkip");

    function render() {
      const s = steps[idx];
      titleEl.textContent = s.title;
      bodyEl.textContent = s.body;
      badgeEl.textContent = `${idx + 1} / ${steps.length}`;
      dotsEl.innerHTML = "";
      steps.forEach(function (_, i) {
        const d = document.createElement("span");
        d.className = "pvx-tut-dot" + (i <= idx ? " active" : "");
        dotsEl.appendChild(d);
      });
      prevBtn.disabled = idx === 0;
      nextBtn.textContent = idx === steps.length - 1 ? "Start Creating" : "Next";
    }

    function close() {
      backdrop.classList.remove("open");
      if (appMeta && appMeta.id) {
        try { localStorage.setItem("pvx_tut_seen_" + appMeta.id, "1"); } catch (e) {}
      }
    }

    function open(startIndex) {
      idx = typeof startIndex === "number" ? startIndex : 0;
      render();
      backdrop.classList.add("open");
    }

    prevBtn.onclick = function () { if (idx > 0) { idx--; render(); } };
    nextBtn.onclick = function () {
      if (idx < steps.length - 1) { idx++; render(); }
      else close();
    };
    skipBtn.onclick = close;
    backdrop.onclick = function (e) { if (e.target === backdrop) close(); };

    return { open: open, close: close };
  }

  async function bootCore() {
    injectCoreStyles();
    const registry = await loadRegistry();
    window.PRIOVEX_HUB = {
      version: registry.hubVersion || "4.0.0",
      registry: registry,
      loadRegistry: loadRegistry,
      toggleFullscreen: toggleFullscreen,
      openTutorialFor: function (appId) {
        const found = (registry.apps || []).find(function (a) { return a.id === appId; });
        createTutorialController(found || { title: "PRIOVEX | LABS" }).open(0);
      },
      brandSvg: BRAND_SVG
    };

    const currentScript = document.querySelector("script[data-pvx-app]");
    const appId = currentScript ? currentScript.getAttribute("data-pvx-app") : null;
    if (!appId || appId === "hub") {
      document.dispatchEvent(new CustomEvent("priovex:ready", { detail: registry }));
      return;
    }

    const appMeta = (registry.apps || []).find(function (a) { return a.id === appId; }) || {
      id: appId,
      title: document.title
    };

    const tutorial = createTutorialController(appMeta);
    window.PRIOVEX_HUB.openTutorial = function () { tutorial.open(0); };

    const inIframe = window.self !== window.top;
    const slot = document.getElementById("priovexCoreSlot");

    const group = document.createElement("div");
    group.className = slot ? "pvx-core-slot-group" : "pvx-core-floating-bar";

    if (!slot) {
      const brandA = document.createElement("a");
      brandA.className = "pvx-core-brand-mini";
      brandA.href = "https://labs.priovex.app";
      brandA.target = inIframe ? "_top" : "_self";
      brandA.innerHTML = BRAND_SVG + "<span>PRIOVEX</span>";
      group.appendChild(brandA);
    }

    // Tutorial Guide Button
    const guideBtn = document.createElement("button");
    guideBtn.type = "button";
    guideBtn.className = "pvx-core-btn";
    guideBtn.innerHTML = "? Guide";
    guideBtn.title = "Open built-in interactive tutorial";
    guideBtn.addEventListener("click", function () { tutorial.open(0); });
    group.appendChild(guideBtn);

    // Fullscreen Button
    const fsBtn = document.createElement("button");
    fsBtn.type = "button";
    fsBtn.className = "pvx-core-btn";
    fsBtn.innerHTML = "&#x26F6; Full";
    fsBtn.title = "Toggle Fullscreen";
    fsBtn.addEventListener("click", toggleFullscreen);
    group.appendChild(fsBtn);

    // Standalone Tab Button (when inside Hub iframe) OR Hub Link (when standalone)
    if (inIframe) {
      const popA = document.createElement("a");
      popA.className = "pvx-core-btn";
      popA.href = window.location.href;
      popA.target = "_blank";
      popA.rel = "noopener noreferrer";
      popA.innerHTML = "&#8599; Standalone";
      popA.title = "Open this app in its own full-screen standalone window";
      group.appendChild(popA);
    } else {
      const hubA = document.createElement("a");
      hubA.className = "pvx-core-btn";
      hubA.href = "./apps.html";
      hubA.innerHTML = "&larr; Apps Hub";
      hubA.title = "Return to PRIOVEX | LABS Featured Apps Hub";
      group.appendChild(hubA);
    }

    if (slot) {
      slot.appendChild(group);
    } else {
      document.body.appendChild(group);
    }

    // Auto-open tutorial once on very first visit per app
    let seen = false;
    try { seen = localStorage.getItem("pvx_tut_seen_" + appId) === "1"; } catch (e) {}
    if (!seen) {
      guideBtn.classList.add("pvx-guide-pulse");
      setTimeout(function () { tutorial.open(0); }, 450);
    }

    document.dispatchEvent(new CustomEvent("priovex:ready", { detail: registry }));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootCore);
  } else {
    bootCore();
  }
})();
