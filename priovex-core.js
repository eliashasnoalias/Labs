/* ============================================================================
 * PRIOVEX | LABS — Fast Global Core, Universal Rec Studio & Signature Previews (v0.05)
 * Zero inline base64 bloat · Zero layout thrashing · Relative Labs routing
 * ============================================================================ */
(function () {
  "use strict";

  const FALLBACK_REGISTRY = {"hubVersion": "0.05", "brand": {"name": "PRIOVEX | LABS", "url": "./index.html", "canonicalOrigin": "https://labs.priovex.app", "socialHandle": "@priovexofficial", "socialUrl": "https://x.com/priovexofficial", "tagline": "Headphones · Touch · 3D Binaural Sound"}, "ecosystem": [{"id": "quant-intel", "division": "QUANT & INTELLIGENCE", "label": "PRIOVEX Markets & Global Intelligence", "shortLabel": "Markets & Intel Terminal", "url": "https://markets.priovex.app", "description": "Live equity & options screening, technical charts, GDELT conflict radar, and real-time market intelligence."}], "apps": [{"id": "velvet-voltage", "num": "01", "title": "VELVET VOLTAGE", "subtitle": "VEXORA™ Audio + LUMAVEX™ Algorithmic Visuals · 8 Classic Worlds", "category": "Flagship 3D Studio", "file": "velvet-voltage.html", "visualTheme": "velvet", "standalone": true, "featured": true, "badge": "VEXORA™ + LUMAVEX™", "bpm": "92–126 BPM", "accent": "#e8b86d", "accentSecondary": "#58c9ec", "description": "Powered by VEXORA™ Audio & LUMAVEX™ Algorithmic Visuals: every launch composes a fresh, ear-pleasing musical progression AND a brand-new multi-layer algorithmic visual world using color harmony theory, Lissajous/Chladni/phyllotaxis geometry, and 8 classic gallery installations.", "tags": ["VEXORA™ Audio", "LUMAVEX™ Visuals", "8 Art Worlds", "Dual A+V + WAV"], "tutorial": [{"title": "Put On Headphones — Unique Seed Every Startup", "body": "Every startup rolls a unique VEXORA™ musical seed AND a unique LUMAVEX™ algorithmic visual genome (color harmony, atmospheric field, and harmonic geometry). Tap '↻ New Seed' anytime to generate a brand-new world."}, {"title": "Touch & Bow Directly on the Canvas", "body": "Tap or glide across the full-screen canvas to bow luminous cello harmonics and spark ribbons with ultra-responsive zero-lag touch."}, {"title": "Consolidated 3-Tab Studio Dock", "body": "All studio controls are streamlined into 3 focused hubs right on the bottom dock: Visuals (8 Art Worlds & Trip FX), Sound & FX (Groove/Stems + Master LPF/XY Pad), and Rec & Vault (Dual A+V, 24-bit WAV, Visual Only & 6 Hot-Cues)."}]}, {"id": "sunken-nave", "num": "02", "title": "THE SUNKEN NAVE", "subtitle": "Submerged Gothic Cathedral · Octobass-Cello & Hydro-Organ", "category": "Flagship 3D Studio", "file": "sunken-nave.html", "visualTheme": "cathedral", "standalone": true, "featured": true, "badge": "LUMAVEX™ Cathedral · VEXORA™", "bpm": "118–132 BPM", "accent": "#22d3ee", "accentSecondary": "#818cf8", "description": "3D submerged gothic cathedral powered by an Octobass-Cello hybrid & Hydro-Organ engine, 10 HRTF stems, distortion-free Butterworth Hydro Pressure filtering with Hold/Latch ON by default, 120 Hz LR4 mono sub, and Universal Rec Studio.", "tags": ["Octobass-Cello", "Hydro-Organ", "LUMAVEX™ Seeds", "Latched XY"], "tutorial": [{"title": "Put On Headphones for 3D Cathedral Depth", "body": "Tap PLAY to awaken the submerged gothic cathedral and its 10 mixable HRTF spatial stems. Drag across the canvas to steer through the flooded arches."}, {"title": "Clean Hydro Pressure & Latched XY Pad", "body": "Open FX & Touch XY to sweep the distortion-free Hydro Pressure filter and smooth beat-synced cathedral gate. Hold / Latch is ON by default so your sculpted tone locks in place when you lift your finger."}, {"title": "Universal Rec Studio & Sample Vault", "body": "Tap Rec Studio to capture Dual A+V (60fps HD), Silent Video Only, or Lossless 24/32-bit WAV, preview your take, download it, or save directly to your shared Sample Vault."}]}, {"id": "night-current", "num": "03", "title": "NIGHT CURRENT", "subtitle": "3D Binaural Doppler Velocity Studio · Liquid DnB & UKG", "category": "Flagship 3D Studio", "file": "night-current.html", "visualTheme": "highway", "standalone": true, "featured": true, "badge": "LUMAVEX™ Doppler · VEXORA™", "bpm": "134–174 BPM", "accent": "#22e6ff", "accentSecondary": "#ff922b", "description": "3D nocturnal wet-asphalt highway engine with 10-stem HRTF mixer, Cello legato lead, 4 DnB / UKG / Breakbeat kits, Latched Touch XY Doppler velocity & smooth slicer, zero-distortion M/S mastering, and Universal Rec Studio.", "tags": ["Liquid DnB", "Doppler HRTF", "LUMAVEX™ Seeds", "60fps HD Rec"], "tutorial": [{"title": "Headphones Recommended — Nocturnal Doppler", "body": "Tap PLAY to ignite the wet-asphalt highway engine across Liquid DnB (174), Deep Roller (172), Nocturnal UKG (134), and Cinematic Breakbeat (140)."}, {"title": "3D Highway & Latched Doppler XY", "body": "Drag the canvas to steer camera yaw/pitch. Open FX & Touch XY to lock Doppler fly-by speed and smooth beat slicing (Hold / Latch enabled by default)."}, {"title": "Universal Rec Studio", "body": "Capture Dual A+V, Silent Video, or Lossless 24/32-bit WAV with instant preview and shared Vault saving."}]}, {"id": "inside-the-spruce", "num": "04", "title": "INSIDE THE SPRUCE", "subtitle": "3D Concert Cello Soundbox · 4 Procedural Wood Chambers", "category": "Flagship 3D Studio", "file": "spruce.html", "visualTheme": "spruce", "standalone": true, "featured": true, "badge": "LUMAVEX™ Spruce · VEXORA™", "bpm": "96–126 BPM", "accent": "#f5a642", "accentSecondary": "#49b6a8", "description": "Step inside the resonant amber soundbox of a concert cello. Swipe directly across the 4 glowing strings to bow live harmonics, switch 4 procedural stereo wood convolver rooms, shape 10 HRTF stems, and capture Dual A+V or 24-bit WAV.", "tags": ["Touch Strings", "4 Wood Rooms", "LUMAVEX™ Seeds", "Rec Studio"], "tutorial": [{"title": "Step Inside the Cello Soundbox", "body": "Put on headphones and tap Enter the Soundbox. Swipe or tap directly across the 4 illuminated cello strings on the canvas to bow live harmonic phrases."}, {"title": "4 Procedural Acoustic Wood Rooms", "body": "Open Rooms & Master to morph between Inside the Soundbox (0.45s), Luthier's Cedar Workshop (1.1s), Stradivari Recital Hall (2.4s), and Alpine Spruce Forest (4.2s)."}, {"title": "Universal Rec Studio & Shared Vault", "body": "Tap Rec Studio in the top bar for Dual A+V (60fps HD), Lossless 24/32-bit WAV, or Visual Only capture, or import samples into Stem 10."}]}], "engine": {"name": "VEXORA™", "fullName": "PRIOVEX VEXORA™ Audio Engine", "tagline": "Generative 3D HRTF Binaural Audio Engine"}, "visualEngine": {"name": "LUMAVEX™", "fullName": "PRIOVEX LUMAVEX™ Visual Engine", "tagline": "Algorithmic 60fps Audio-Reactive Visual Engine"}};

  // Detect whether current page is inside /playground/ subdirectory
  const IS_SUBDIR = /\/playground\//i.test(window.location.pathname || "");
  const BASE = IS_SUBDIR ? ".." : ".";
  const LOGO_WIDE_SRC = BASE + "/priovex-logo-wide.webp";
  const LOGO_ICON_SRC = BASE + "/priovex-icon.webp";
  const FAVICON_SRC = BASE + "/favicon.png";
  const HOME_HREF = BASE + "/index.html";

  const wideLogoImg = new Image();
  wideLogoImg.src = LOGO_WIDE_SRC;

  function hydrateBrandAssets() {
    let fav = document.querySelector('link[rel="icon"]');
    if (!fav) {
      fav = document.createElement("link");
      fav.rel = "icon";
      document.head.appendChild(fav);
    }
    fav.type = "image/png";
    fav.href = FAVICON_SRC;

    document.querySelectorAll('img[data-pvx-logo="wide"]').forEach(function (img) {
      img.decoding = "async";
      if (!img.getAttribute("src")) img.src = LOGO_WIDE_SRC;
      if (!img.alt) img.alt = "PRIOVEX | LABS";
    });
    document.querySelectorAll('img[data-pvx-logo="icon"]').forEach(function (img) {
      img.decoding = "async";
      if (!img.getAttribute("src")) img.src = LOGO_ICON_SRC;
      if (!img.alt) img.alt = "PRIOVEX | LABS";
    });
    // Guarantee all internal PRIOVEX | LABS brand links ALWAYS stay inside Labs (never financial priovex.app)
    document.querySelectorAll("a[data-pvx-brand-url]").forEach(function (a) {
      a.href = HOME_HREF;
    });
  }

  function injectCoreStyles() {
    if (document.getElementById("pvx-core-styles")) return;
    const style = document.createElement("style");
    style.id = "pvx-core-styles";
    style.textContent = `
      .pvx-official-logo-wide { height: 28px; width: auto; display: block; object-fit: contain; }
      .pvx-core-slot-group { display: inline-flex; align-items: center; gap: 6px; flex-wrap: nowrap; }
      .pvx-core-btn {
        appearance: none; border: 1px solid rgba(56, 189, 248, 0.34); background: rgba(9, 17, 32, 0.94);
        color: #e2f3ff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 0.72rem; font-weight: 700; padding: 5px 10px; border-radius: 999px; cursor: pointer;
        text-decoration: none; display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;
      }
      .pvx-core-btn:hover { border-color: #38bdf8; background: rgba(16, 34, 62, 0.98); color: #ffffff; }
      .pvx-core-floating-bar {
        position: fixed; top: 10px; right: 10px; z-index: 99990; display: inline-flex; align-items: center;
        gap: 6px; padding: 5px 8px; border-radius: 999px; background: rgba(6, 12, 24, 0.94);
        border: 1px solid rgba(56, 189, 248, 0.34);
      }
      #pvxTutorialBackdrop {
        position: fixed; inset: 0; z-index: 100000; background: rgba(2, 6, 14, 0.86);
        display: none; align-items: center; justify-content: center; padding: 18px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      #pvxTutorialBackdrop.open { display: flex; }
      .pvx-tut-card {
        width: min(470px, 100%); background: linear-gradient(155deg, #0d1628 0%, #070c17 100%);
        border: 1px solid rgba(56, 189, 248, 0.38); border-radius: 18px; padding: 22px; color: #eaf6ff;
        box-shadow: 0 20px 56px rgba(0, 0, 0, 0.72);
      }
      .pvx-tut-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px; }
      .pvx-tut-brand img { height: 22px; width: auto; display: block; }
      .pvx-tut-step-badge {
        font-size: 0.7rem; font-weight: 700; color: #94a3b8; background: rgba(56, 189, 248, 0.12);
        border: 1px solid rgba(56, 189, 248, 0.24); padding: 3px 9px; border-radius: 999px;
      }
      .pvx-tut-title { font-size: 1.12rem; font-weight: 800; margin-bottom: 10px; }
      .pvx-tut-body { font-size: 0.89rem; line-height: 1.56; color: #cbd5e1; margin-bottom: 18px; }
      .pvx-tut-dots { display: flex; gap: 6px; margin-bottom: 18px; }
      .pvx-tut-dot { height: 4px; flex: 1; border-radius: 4px; background: rgba(148, 163, 184, 0.22); }
      .pvx-tut-dot.active { background: #38bdf8; }
      .pvx-tut-actions { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .pvx-tut-btn {
        appearance: none; border: 1px solid rgba(148, 163, 184, 0.26); background: rgba(15, 23, 42, 0.92);
        color: #e2e8f0; padding: 8px 14px; border-radius: 999px; font-size: 0.8rem; font-weight: 700; cursor: pointer;
      }
      .pvx-tut-btn.primary { background: linear-gradient(135deg, #1d9bf0, #0ea5e9); border-color: #38bdf8; color: #fff; }
      .pvx-tut-btn:disabled { opacity: 0.35; cursor: not-allowed; }

      /* VEXORA™ Branded Pill & (?) Trigger */
      .vexora-badge-pill {
        display: inline-flex; align-items: center; gap: 7px; padding: 5px 7px 5px 12px;
        border-radius: 999px; background: linear-gradient(135deg, rgba(16, 26, 46, 0.94), rgba(12, 18, 34, 0.96));
        border: 1px solid rgba(56, 189, 248, 0.44); color: #e2f3ff;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 11px; font-weight: 800; letter-spacing: 0.09em; text-transform: uppercase;
        cursor: pointer; transition: border-color 0.16s ease, transform 0.14s ease, box-shadow 0.16s ease;
        user-select: none; white-space: nowrap;
      }
      .vexora-badge-pill:hover {
        border-color: #7dd3fc; transform: translateY(-1px);
        box-shadow: 0 6px 20px rgba(56, 189, 248, 0.22);
      }
      .vexora-badge-pill .vx-kicker { color: #8ea6bf; font-weight: 700; font-size: 9.5px; letter-spacing: 0.12em; }
      .vexora-badge-pill .vx-name {
        background: linear-gradient(90deg, #e8b86d 0%, #38bdf8 60%, #a855f7 100%);
        -webkit-background-clip: text; background-clip: text; color: transparent; font-weight: 900;
      }
      .vexora-q-btn {
        display: inline-flex; align-items: center; justify-content: center;
        width: 20px; height: 20px; border-radius: 50%; border: 1px solid rgba(56, 189, 248, 0.6);
        background: rgba(56, 189, 248, 0.18); color: #7dd3fc; font-family: ui-monospace, monospace;
        font-size: 11.5px; font-weight: 900; line-height: 1; cursor: pointer; flex-shrink: 0;
        transition: background 0.14s ease, color 0.14s ease, transform 0.14s ease;
      }
      .vexora-badge-pill:hover .vexora-q-btn, .vexora-q-btn:hover {
        background: #38bdf8; color: #04101d; transform: scale(1.08);
      }

      /* Dynamic VEXORA™ Pop-Up Informational Card */
      #pvxVexoraBackdrop {
        position: fixed; inset: 0; z-index: 100005; background: rgba(2, 6, 14, 0.84);
        display: none; align-items: center; justify-content: center; padding: 16px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      #pvxVexoraBackdrop.open { display: flex; }
      .vx-card {
        width: min(540px, 100%); max-height: 90dvh; overflow-y: auto;
        background: linear-gradient(160deg, #0d1629 0%, #060a14 100%);
        border: 1px solid rgba(56, 189, 248, 0.42); border-radius: 20px;
        box-shadow: 0 28px 72px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(232, 184, 109, 0.12);
        color: #eef6ff; overflow: hidden; display: flex; flex-direction: column;
        animation: vxPopIn 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      }
      @keyframes vxPopIn {
        from { opacity: 0; transform: translateY(10px) scale(0.97); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .vx-stage-wrap {
        position: relative; height: 116px; background: #040710;
        border-bottom: 1px solid rgba(56, 189, 248, 0.22); overflow: hidden; flex-shrink: 0;
      }
      .vx-stage-wrap canvas { width: 100%; height: 100%; display: block; }
      .vx-stage-hud {
        position: absolute; inset: 0; padding: 12px 16px;
        display: flex; flex-direction: column; justify-content: space-between;
        background: linear-gradient(180deg, rgba(4, 7, 16, 0.35), rgba(6, 10, 20, 0.86));
      }
      .vx-top-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .vx-chip {
        display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px;
        background: rgba(5, 10, 20, 0.84); border: 1px solid rgba(56, 189, 248, 0.42);
        font-family: ui-monospace, monospace; font-size: 10px; font-weight: 800; color: #7dd3fc; letter-spacing: 0.08em;
      }
      .vx-close {
        appearance: none; border: 1px solid rgba(148, 163, 184, 0.3); background: rgba(10, 16, 30, 0.9);
        color: #e2e8f0; border-radius: 999px; padding: 4px 12px; font-size: 11.5px; font-weight: 700; cursor: pointer;
      }
      .vx-close:hover { border-color: #38bdf8; color: #fff; }
      .vx-title-row { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .vx-title-row h3 {
        margin: 0; font-size: 21px; font-weight: 900; letter-spacing: 0.12em;
        background: linear-gradient(90deg, #fff5e6 0%, #e8b86d 42%, #38bdf8 100%);
        -webkit-background-clip: text; background-clip: text; color: transparent;
      }
      .vx-seed-readout { font-family: ui-monospace, monospace; font-size: 10.5px; color: #e8b86d; font-weight: 700; }
      .vx-body { padding: 15px 18px 18px; display: flex; flex-direction: column; gap: 12px; overflow-y: auto; }
      .vx-lead { font-size: 13px; line-height: 1.54; color: #cbd5e1; margin: 0; }
      .vx-pillars-bar { display: flex; gap: 5px; flex-wrap: wrap; }
      .vx-p-btn {
        appearance: none; border: 1px solid rgba(148, 163, 184, 0.22); background: rgba(255, 255, 255, 0.03);
        color: #94a3b8; border-radius: 999px; padding: 5px 10px; font-size: 11px; font-weight: 700; cursor: pointer;
        transition: all 0.14s ease;
      }
      .vx-p-btn:hover { border-color: rgba(56, 189, 248, 0.5); color: #fff; }
      .vx-p-btn.active { background: rgba(56, 189, 248, 0.18); border-color: #38bdf8; color: #fff; }
      .vx-detail-box {
        padding: 12px 13px; border-radius: 13px; background: rgba(255, 255, 255, 0.035);
        border: 1px solid rgba(56, 189, 248, 0.22);
      }
      .vx-detail-box strong { display: block; font-size: 13px; color: #f8fafc; margin-bottom: 4px; }
      .vx-detail-box p { margin: 0; font-size: 12.2px; line-height: 1.52; color: #b7c7d9; }
      .vx-spec-tag {
        display: inline-block; margin-top: 7px; font-family: ui-monospace, monospace; font-size: 10px;
        color: #38bdf8; background: rgba(56, 189, 248, 0.10); border: 1px solid rgba(56, 189, 248, 0.28);
        padding: 2px 8px; border-radius: 6px;
      }
      .vx-caps {
        display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px;
        font-family: ui-monospace, monospace; font-size: 9.5px; text-align: center;
      }
      @media (max-width: 480px) { .vx-caps { grid-template-columns: repeat(2, 1fr); } }
      .vx-cap-cell {
        padding: 6px 5px; border-radius: 9px; background: rgba(4, 9, 18, 0.85);
        border: 1px solid rgba(148, 163, 184, 0.15); color: #94a3b8;
      }
      .vx-cap-cell b { display: block; color: #34d399; font-size: 10px; margin-top: 2px; }
      .vx-foot-actions { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .vx-roll-btn {
        appearance: none; border: 1px solid rgba(232, 184, 109, 0.55); background: rgba(232, 184, 109, 0.14);
        color: #fce5b8; border-radius: 999px; padding: 8px 14px; font-size: 12px; font-weight: 700; cursor: pointer;
      }
      .vx-roll-btn:hover { background: rgba(232, 184, 109, 0.26); color: #fff; }
      .vx-launch-btn {
        display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 999px;
        background: linear-gradient(135deg, #38bdf8, #0ea5e9); color: #04101d; text-decoration: none;
        font-size: 12px; font-weight: 800;
      }
      
      /* LUMAVEX™ Visual Engine Pill & (?) Trigger */
      .lumavex-badge-pill {
        display: inline-flex; align-items: center; gap: 7px; padding: 5px 7px 5px 12px;
        border-radius: 999px; background: linear-gradient(135deg, rgba(22, 16, 40, 0.94), rgba(10, 18, 32, 0.96));
        border: 1px solid rgba(192, 132, 252, 0.48); color: #f3e8ff;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 11px; font-weight: 800; letter-spacing: 0.09em; text-transform: uppercase;
        cursor: pointer; transition: border-color 0.16s ease, transform 0.14s ease, box-shadow 0.16s ease;
        user-select: none; white-space: nowrap;
      }
      .lumavex-badge-pill:hover {
        border-color: #d8b4fe; transform: translateY(-1px);
        box-shadow: 0 6px 20px rgba(192, 132, 252, 0.24);
      }
      .lumavex-badge-pill .lx-kicker { color: #a5b4fc; font-weight: 700; font-size: 9.5px; letter-spacing: 0.12em; }
      .lumavex-badge-pill .lx-name {
        background: linear-gradient(90deg, #f472b6 0%, #c084fc 48%, #38bdf8 100%);
        -webkit-background-clip: text; background-clip: text; color: transparent; font-weight: 900;
      }
      .lumavex-q-btn {
        display: inline-flex; align-items: center; justify-content: center;
        width: 20px; height: 20px; border-radius: 50%; border: 1px solid rgba(192, 132, 252, 0.65);
        background: rgba(192, 132, 252, 0.20); color: #e9d5ff; font-family: ui-monospace, monospace;
        font-size: 11.5px; font-weight: 900; line-height: 1; cursor: pointer; flex-shrink: 0;
        transition: background 0.14s ease, color 0.14s ease, transform 0.14s ease;
      }
      .lumavex-badge-pill:hover .lumavex-q-btn, .lumavex-q-btn:hover {
        background: #c084fc; color: #090514; transform: scale(1.08);
      }
      #pvxLumavexBackdrop {
        position: fixed; inset: 0; z-index: 100006; background: rgba(2, 6, 14, 0.84);
        display: none; align-items: center; justify-content: center; padding: 16px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      #pvxLumavexBackdrop.open { display: flex; }
      .lx-dna-strip {
        display: flex; flex-wrap: wrap; gap: 5px; font-family: ui-monospace, monospace; font-size: 9.5px;
      }
      .lx-dna-chip {
        padding: 3px 8px; border-radius: 6px; background: rgba(192, 132, 252, 0.12);
        border: 1px solid rgba(192, 132, 252, 0.30); color: #e9d5ff; font-weight: 700;
      }

      .vx-ip-line { font-size: 10px; color: #64748b; border-top: 1px solid rgba(148, 163, 184, 0.12); padding-top: 9px; }

    `;
    document.head.appendChild(style);
  }

  // ==========================================================================
  // HD CAPTURE & EXPORT ENGINE (60fps 16Mbps Video, 24-bit & 32-bit WAV, PNG)
  // ==========================================================================
  function formatStamp() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 600);
  }

  function encodeWav24(chunksL, chunksR, sampleRate) {
    let totalSamples = 0;
    for (let i = 0; i < chunksL.length; i++) totalSamples += chunksL[i].length;
    const blockAlign = 6, dataSize = totalSamples * blockAlign;
    const buffer = new ArrayBuffer(44 + dataSize), view = new DataView(buffer);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i)); };
    w(0, "RIFF"); view.setUint32(4, 36 + dataSize, true); w(8, "WAVE"); w(12, "fmt ");
    view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 2, true);
    view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true); view.setUint16(34, 24, true);
    w(36, "data"); view.setUint32(40, dataSize, true);
    let offset = 44;
    for (let c = 0; c < chunksL.length; c++) {
      const L = chunksL[c], R = chunksR[c] || L;
      for (let i = 0; i < L.length; i++) {
        let vL = Math.round(Math.max(-1, Math.min(1, L[i])) * 8388607);
        let vR = Math.round(Math.max(-1, Math.min(1, R[i])) * 8388607);
        if (vL < 0) vL += 16777216;
        if (vR < 0) vR += 16777216;
        view.setUint8(offset++, vL & 0xff); view.setUint8(offset++, (vL >> 8) & 0xff); view.setUint8(offset++, (vL >> 16) & 0xff);
        view.setUint8(offset++, vR & 0xff); view.setUint8(offset++, (vR >> 8) & 0xff); view.setUint8(offset++, (vR >> 16) & 0xff);
      }
    }
    return new Blob([buffer], { type: "audio/wav" });
  }

  function encodeWav32Float(chunksL, chunksR, sampleRate) {
    let totalSamples = 0;
    for (let i = 0; i < chunksL.length; i++) totalSamples += chunksL[i].length;
    const blockAlign = 8, dataSize = totalSamples * blockAlign;
    const buffer = new ArrayBuffer(44 + dataSize), view = new DataView(buffer);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i)); };
    w(0, "RIFF"); view.setUint32(4, 36 + dataSize, true); w(8, "WAVE"); w(12, "fmt ");
    view.setUint32(16, 16, true); view.setUint16(20, 3, true); view.setUint16(22, 2, true);
    view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true); view.setUint16(34, 32, true);
    w(36, "data"); view.setUint32(40, dataSize, true);
    let offset = 44;
    for (let c = 0; c < chunksL.length; c++) {
      const L = chunksL[c], R = chunksR[c] || L;
      for (let i = 0; i < L.length; i++) {
        view.setFloat32(offset, L[i], true); offset += 4;
        view.setFloat32(offset, R[i], true); offset += 4;
      }
    }
    return new Blob([buffer], { type: "audio/wav" });
  }

  function drawWatermark(ctx2d, width, height) {
    if (!ctx2d || !wideLogoImg.complete || !wideLogoImg.naturalWidth) return;
    const targetH = Math.max(20, Math.min(38, Math.round(height * 0.04)));
    const targetW = Math.round(targetH * (wideLogoImg.naturalWidth / wideLogoImg.naturalHeight));
    const pad = Math.max(12, Math.round(width * 0.018));
    ctx2d.save();
    ctx2d.globalAlpha = 0.86;
    ctx2d.drawImage(wideLogoImg, width - targetW - pad, height - targetH - pad, targetW, targetH);
    ctx2d.restore();
  }

  function exportHdFrame(canvas, appSlug, onToast) {
    if (!canvas) return;
    try {
      const out = document.createElement("canvas");
      out.width = canvas.width; out.height = canvas.height;
      const octx = out.getContext("2d");
      octx.drawImage(canvas, 0, 0);
      drawWatermark(octx, out.width, out.height);
      const fname = `priovex-labs-${appSlug || "visual"}-${formatStamp()}-HD.png`;
      if (out.toBlob) {
        out.toBlob((blob) => {
          if (!blob) return;
          downloadBlob(blob, fname);
          if (onToast) onToast(`Exported HD Frame (${out.width}×${out.height} PNG)`);
        }, "image/png", 1.0);
      }
    } catch (e) { if (onToast) onToast("Unable to export PNG frame"); }
  }

  function createHdVideoRecorder(canvas, audioStream, appSlug, onToast, onStopCallback, opts) {
    const videoOnly = !!(opts && opts.videoOnly);
    const tracks = canvas.captureStream(60).getVideoTracks().slice();
    if (!videoOnly && audioStream) audioStream.getAudioTracks().forEach((t) => tracks.push(t));
    const combined = new MediaStream(tracks);
    const candidates = videoOnly
      ? ["video/mp4;codecs=avc1", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"]
      : ["video/mp4;codecs=avc1,mp4a.40.2", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"];
    const mime = (typeof MediaRecorder !== "undefined" && candidates.find((m) => MediaRecorder.isTypeSupported(m))) || "";
    if (!mime) throw new Error("MediaRecorder unsupported");
    const recOpts = videoOnly ? { mimeType: mime, videoBitsPerSecond: 16000000 } : { mimeType: mime, videoBitsPerSecond: 16000000, audioBitsPerSecond: 320000 };
    const rec = new MediaRecorder(combined, recOpts);
    const chunks = [];
    rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
    rec.onstop = () => {
      const ext = mime.includes("mp4") ? "mp4" : "webm";
      const blob = new Blob(chunks, { type: mime });
      downloadBlob(blob, `priovex-labs-${appSlug || "studio"}-${formatStamp()}-${videoOnly ? "HD60-SILENT" : "HD60-AV"}.${ext}`);
      if (onToast) onToast(videoOnly ? `Exported HD Silent Video (.${ext})` : `Exported HD Video + Audio (.${ext})`);
      if (onStopCallback) onStopCallback(blob);
    };
    rec.start(250);
    return rec;
  }

  window.PRIOVEX_MEDIA = { encodeWav24, encodeWav32Float, exportHdFrame, drawWatermark, createHdVideoRecorder, downloadBlob, formatStamp };

  // ==========================================================================
  // UNIVERSAL REC STUDIO DRAWER (Dual A+V / 24-bit & 32-bit WAV / Visual Only)
  // ==========================================================================
  window.PRIOVEX_REC_STUDIO = (function () {
    let drawer = null, backdrop = null, cfg = null, mode = "dual", logoStamp = true;
    let recording = false, startTime = 0, timerId = null, meterRaf = null, mediaRec = null, wavNode = null, wavSink = null;
    let wavL = [], wavR = [], lastBlob = null, lastExt = "webm", lastIsAudio = false;

    function shouldStamp() { return recording && logoStamp && (mode === "dual" || mode === "visual"); }

    function saveWavToSharedVault(blob, name) {
      if (!window.indexedDB || !blob) return Promise.resolve(false);
      return blob.arrayBuffer().then((ab) => new Promise((resolve) => {
        try {
          const req = indexedDB.open("VelvetVoltageSampleVault", 1);
          req.onupgradeneeded = (e) => { const db = e.target.result; if (!db.objectStoreNames.contains("samples")) db.createObjectStore("samples", { keyPath: "id" }); };
          req.onsuccess = (e) => {
            const db = e.target.result;
            const tx = db.transaction("samples", "readwrite");
            tx.objectStore("samples").put({ id: "smp_rec_" + Date.now(), name, type: "audio/wav", size: ab.byteLength, arrayBuffer: ab, data: ab, addedAt: Date.now(), cues: [null,null,null,null,null,null], hotCues: [null,null,null,null], volume: 0.9, pitch: 1.0 });
            tx.oncomplete = () => resolve(true); tx.onerror = () => resolve(false);
          };
          req.onerror = () => resolve(false);
        } catch (err) { resolve(false); }
      }));
    }

    function ensureDrawer() {
      if (drawer) return;
      backdrop = document.createElement("div");
      backdrop.style.cssText = "position:fixed;inset:0;z-index:99996;background:rgba(2,6,14,0.68);display:none;";
      drawer = document.createElement("aside");
      drawer.setAttribute("role", "dialog"); drawer.setAttribute("aria-modal", "true");
      drawer.style.cssText = "position:fixed;top:10px;right:10px;bottom:10px;z-index:99997;width:min(390px,calc(100vw - 20px));background:rgba(8,14,26,0.97);border:1px solid rgba(56,189,248,0.38);border-radius:20px;box-shadow:0 24px 64px rgba(0,0,0,0.75);color:#eaf6ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;display:none;flex-direction:column;overflow:hidden;";
      drawer.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid rgba(56,189,248,0.18);">
          <div><strong style="font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:#38bdf8;">Universal Rec Studio</strong><div style="font-size:11px;color:#8ea6bf;">Dual A+V &middot; Lossless 24/32-bit WAV &middot; Visual Only</div></div>
          <button type="button" id="pvxRecClose" style="background:rgba(15,23,42,0.9);border:1px solid rgba(148,163,184,0.28);color:#e2e8f0;border-radius:999px;padding:5px 12px;font-size:12px;font-weight:700;cursor:pointer;">Done</button>
        </div>
        <div style="flex:1;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:12px;">
          <div style="background:rgba(255,255,255,0.035);border:1px solid rgba(255,255,255,0.08);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#38bdf8;"><span>Capture Mode</span><strong id="pvxRecTimer" style="font-family:ui-monospace,monospace;color:#fff;font-size:12px;">00:00</strong></div>
            <div id="pvxRecModes" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
              <button type="button" data-rm="dual" style="padding:8px;border-radius:10px;border:1px solid #38bdf8;background:rgba(56,189,248,0.18);color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;">Dual A+V (60fps)</button>
              <button type="button" data-rm="visual" style="padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);color:#cbd5e1;font-size:11.5px;font-weight:700;cursor:pointer;">Visual Only (60fps)</button>
              <button type="button" data-rm="wav24" style="padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);color:#cbd5e1;font-size:11.5px;font-weight:700;cursor:pointer;">Audio 24-bit WAV</button>
              <button type="button" data-rm="wav32" style="padding:8px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);color:#cbd5e1;font-size:11.5px;font-weight:700;cursor:pointer;">Audio 32-bit Float</button>
            </div>
            <button type="button" id="pvxRecStampBtn" style="padding:8px 10px;border-radius:10px;border:1px solid rgba(56,189,248,0.45);background:rgba(56,189,248,0.14);color:#e2f3ff;font-size:11.5px;font-weight:700;cursor:pointer;">PRIOVEX | LABS Video Stamp: ON</button>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:11px;color:#8ea6bf;margin-bottom:5px;"><span>Studio Output Level</span><strong id="pvxRecStatus" style="font-family:ui-monospace,monospace;color:#e2f3ff;">Standby</strong></div>
              <div style="width:100%;height:8px;border-radius:999px;background:rgba(255,255,255,0.08);overflow:hidden;"><div id="pvxRecMeter" style="width:0%;height:100%;background:linear-gradient(90deg,#34d399,#38bdf8 65%,#fb7185);"></div></div>
            </div>
            <div style="display:grid;grid-template-columns:1.6fr 1fr;gap:7px;">
              <button type="button" id="pvxRecActionBtn" style="padding:11px;border-radius:11px;border:1px solid rgba(251,113,133,0.65);background:rgba(225,29,72,0.28);color:#fff;font-size:12px;font-weight:800;letter-spacing:0.08em;cursor:pointer;">&#9679; START RECORDING</button>
              <button type="button" id="pvxRecPngBtn" style="padding:11px;border-radius:11px;border:1px solid rgba(56,189,248,0.4);background:rgba(14,165,233,0.12);color:#bae6fd;font-size:11.5px;font-weight:700;cursor:pointer;">HD PNG Snap</button>
            </div>
          </div>
          <div id="pvxRecPreviewCard" style="display:none;background:rgba(255,255,255,0.035);border:1px solid rgba(56,189,248,0.26);border-radius:14px;padding:12px;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#38bdf8;"><span>Latest Take Preview</span><span id="pvxRecMeta" style="font-family:ui-monospace,monospace;color:#cbd5e1;">—</span></div>
            <div id="pvxRecMediaWrap"></div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">
              <button type="button" id="pvxRecDownloadBtn" style="padding:9px;border-radius:10px;border:1px solid #38bdf8;background:linear-gradient(135deg,#1d9bf0,#0ea5e9);color:#fff;font-size:12px;font-weight:700;cursor:pointer;">&#11015; Download</button>
              <button type="button" id="pvxRecVaultBtn" style="padding:9px;border-radius:10px;border:1px solid rgba(56,189,248,0.4);background:rgba(56,189,248,0.12);color:#e2f3ff;font-size:12px;font-weight:700;cursor:pointer;">+ Save to Vault</button>
            </div>
          </div>
        </div>`;
      document.body.appendChild(backdrop); document.body.appendChild(drawer);
      const close = () => { drawer.style.display = "none"; backdrop.style.display = "none"; if (meterRaf) { cancelAnimationFrame(meterRaf); meterRaf = null; } };
      backdrop.addEventListener("click", close); drawer.querySelector("#pvxRecClose").addEventListener("click", close);
      drawer.querySelectorAll("#pvxRecModes button").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (recording) return;
          mode = btn.getAttribute("data-rm");
          drawer.querySelectorAll("#pvxRecModes button").forEach((b) => {
            const on = b === btn;
            b.style.borderColor = on ? "#38bdf8" : "rgba(255,255,255,0.12)";
            b.style.background = on ? "rgba(56,189,248,0.18)" : "rgba(255,255,255,0.03)";
            b.style.color = on ? "#fff" : "#cbd5e1";
          });
        });
      });
      drawer.querySelector("#pvxRecStampBtn").addEventListener("click", (e) => {
        logoStamp = !logoStamp;
        e.currentTarget.textContent = "PRIOVEX | LABS Video Stamp: " + (logoStamp ? "ON" : "OFF");
      });
      drawer.querySelector("#pvxRecPngBtn").addEventListener("click", () => { if (cfg) window.PRIOVEX_MEDIA.exportHdFrame(cfg.getCanvas(), cfg.slug, cfg.toast); });
      drawer.querySelector("#pvxRecDownloadBtn").addEventListener("click", () => { if (lastBlob) window.PRIOVEX_MEDIA.downloadBlob(lastBlob, `priovex-labs-${(cfg && cfg.slug) || "studio"}-${formatStamp()}.${lastExt}`); });
      drawer.querySelector("#pvxRecVaultBtn").addEventListener("click", () => {
        if (!lastBlob || !lastIsAudio) return;
        saveWavToSharedVault(lastBlob, `${(cfg && cfg.slug) || "studio"}-take-${formatStamp()}.wav`).then((ok) => {
          if (cfg && cfg.onVaultSaved) cfg.onVaultSaved();
          if (cfg && cfg.toast) cfg.toast(ok ? "Saved Take to Shared Sample Vault" : "Could not save to Vault");
        });
      });
      drawer.querySelector("#pvxRecActionBtn").addEventListener("click", toggleRec);
    }

    function showTake(blob, ext, isAudio) {
      lastBlob = blob; lastExt = ext; lastIsAudio = isAudio;
      const url = URL.createObjectURL(blob), mb = (blob.size / 1048576).toFixed(2);
      drawer.querySelector("#pvxRecMeta").textContent = `${ext.toUpperCase()} · ${mb} MB`;
      drawer.querySelector("#pvxRecMediaWrap").innerHTML = isAudio
        ? `<audio controls src="${url}" style="width:100%;border-radius:10px;"></audio>`
        : `<video controls playsinline src="${url}" style="width:100%;max-height:190px;border-radius:10px;background:#000;"></video>`;
      drawer.querySelector("#pvxRecVaultBtn").style.display = isAudio ? "block" : "none";
      drawer.querySelector("#pvxRecPreviewCard").style.display = "flex";
      if (cfg && cfg.toast) cfg.toast(`Studio Take Ready (${mb} MB)`);
    }

    function toggleRec() {
      if (!cfg) return;
      const actionBtn = drawer.querySelector("#pvxRecActionBtn"), statusEl = drawer.querySelector("#pvxRecStatus"), timerEl = drawer.querySelector("#pvxRecTimer");
      if (!recording) {
        if (mode !== "visual" && cfg.ensureAudio && !cfg.ensureAudio()) return;
        recording = true; startTime = Date.now();
        actionBtn.innerHTML = "&#9632; STOP RECORDING"; actionBtn.style.background = "linear-gradient(135deg,#e11d48,#881337)";
        statusEl.textContent = "REC " + mode.toUpperCase(); timerEl.textContent = "00:00";
        clearInterval(timerId);
        timerId = setInterval(() => { const s = Math.floor((Date.now() - startTime) / 1000); timerEl.textContent = `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`; }, 300);
        if (mode === "wav24" || mode === "wav32") {
          const ac = cfg.getAudioCtx(), tapSrc = cfg.getMasterNode();
          wavL = []; wavR = [];
          try {
            wavNode = ac.createScriptProcessor(4096, 2, 2);
            wavNode.onaudioprocess = (ev) => { if (!recording) return; wavL.push(new Float32Array(ev.inputBuffer.getChannelData(0))); wavR.push(new Float32Array(ev.inputBuffer.getChannelData(1))); };
            wavSink = ac.createGain(); wavSink.gain.value = 0;
            tapSrc.connect(wavNode); wavNode.connect(wavSink).connect(ac.destination);
          } catch (e) { recording = false; if (cfg.toast) cfg.toast("WAV capture unavailable"); }
        } else {
          try {
            const c = cfg.getCanvas(), isVis = mode === "visual";
            const aStream = (!isVis && cfg.getAudioStream) ? cfg.getAudioStream() : null;
            const tracks = c.captureStream(60).getVideoTracks().slice();
            if (!isVis && aStream) aStream.getAudioTracks().forEach((t) => tracks.push(t));
            const combined = new MediaStream(tracks);
            const cands = isVis ? ["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"] : ["video/mp4;codecs=avc1,mp4a.40.2","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"];
            const mime = cands.find((m) => MediaRecorder.isTypeSupported(m)) || "";
            const chunks = [];
            mediaRec = mime ? new MediaRecorder(combined, isVis ? { mimeType: mime, videoBitsPerSecond: 16000000 } : { mimeType: mime, videoBitsPerSecond: 16000000, audioBitsPerSecond: 320000 }) : new MediaRecorder(combined);
            mediaRec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
            mediaRec.onstop = () => { const fm = mediaRec.mimeType || "video/webm"; showTake(new Blob(chunks, { type: fm }), fm.includes("mp4") ? "mp4" : "webm", false); };
            mediaRec.start(200);
          } catch (e) {
            recording = false; clearInterval(timerId); actionBtn.innerHTML = "&#9679; START RECORDING"; statusEl.textContent = "Standby";
            if (cfg.toast) cfg.toast("Video capture unsupported — use Audio WAV");
          }
        }
      } else {
        recording = false; clearInterval(timerId);
        actionBtn.innerHTML = "&#9679; START RECORDING"; actionBtn.style.background = "rgba(225,29,72,0.28)"; statusEl.textContent = "Standby";
        if (wavNode) {
          try { cfg.getMasterNode().disconnect(wavNode); wavNode.disconnect(); if (wavSink) wavSink.disconnect(); } catch (e) {}
          wavNode = null; wavSink = null;
          if (wavL.length > 0) {
            const sr = cfg.getAudioCtx().sampleRate;
            showTake(mode === "wav32" ? encodeWav32Float(wavL, wavR, sr) : encodeWav24(wavL, wavR, sr), "wav", true);
          }
        }
        if (mediaRec && mediaRec.state !== "inactive") { try { mediaRec.stop(); } catch (e) {} mediaRec = null; }
      }
    }

    function open() {
      ensureDrawer(); backdrop.style.display = "block"; drawer.style.display = "flex";
      const meterEl = drawer.querySelector("#pvxRecMeter"), buf = new Uint8Array(128);
      function tickMeter() {
        if (drawer.style.display === "none") { meterRaf = null; return; }
        meterRaf = requestAnimationFrame(tickMeter);
        const an = cfg && cfg.getAnalyser ? cfg.getAnalyser() : null;
        if (an) {
          an.getByteTimeDomainData(buf);
          let pk = 0; for (let i = 0; i < buf.length; i++) { const d = Math.abs(buf[i] - 128) / 128; if (d > pk) pk = d; }
          meterEl.style.width = Math.min(100, Math.round(pk * 185)) + "%";
        } else { meterEl.style.width = recording ? "38%" : "0%"; }
      }
      if (!meterRaf) meterRaf = requestAnimationFrame(tickMeter);
    }
    return { register: (o) => { cfg = o; }, open, shouldStamp };
  })();

  // ==========================================================================
  // HIGH-ART SIGNATURE STUDIO PREVIEWS (30FPS THROTTLED + INTERSECTIONOBSERVER)
  // Rich, vivid, faithful to each studio's real graphics — 0% CPU off-screen!
  // ==========================================================================
  function attachLiveCardPreview(canvas, theme, accent, accent2) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    let visible = false, rafId = null, lastMs = 0, t = Math.random() * 12;
    let cw = 320, ch = 160;

    function fit() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      cw = rect.width; ch = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(now) {
      if (!visible || document.hidden) { rafId = null; return; }
      rafId = requestAnimationFrame(draw);
      if (now - lastMs < 33) return; // Smooth 30fps cap for ultra-snappy page scrolling!
      lastMs = now;
      t += 0.028;
      const w = cw, h = ch;

      if (theme === "velvet") {
        // Velvet Voltage: Radiant golden-hour volumetric shafts + luminous silk cello ribbons + glowing heart
        const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 8, w * 0.5, h * 0.5, w * 0.72);
        bg.addColorStop(0, "#241628"); bg.addColorStop(0.55, "#0d0c18"); bg.addColorStop(1, "#05060b");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

        ctx.save(); ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < 3; i++) {
          const sx = w * (0.25 + i * 0.25) + Math.sin(t * 0.5 + i) * 18;
          const rg = ctx.createLinearGradient(sx, 0, sx + 26, h);
          rg.addColorStop(0, "rgba(232, 184, 109, 0.20)"); rg.addColorStop(1, "transparent");
          ctx.fillStyle = rg;
          ctx.beginPath(); ctx.moveTo(sx - 14, 0); ctx.lineTo(sx + 14, 0); ctx.lineTo(sx + 48, h); ctx.lineTo(sx - 24, h); ctx.closePath(); ctx.fill();
        }
        const heart = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, h * 0.55);
        heart.addColorStop(0, "rgba(246, 227, 190, 0.42)"); heart.addColorStop(0.45, "rgba(232, 184, 109, 0.16)"); heart.addColorStop(1, "transparent");
        ctx.fillStyle = heart; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, h * 0.55, 0, Math.PI * 2); ctx.fill();
        for (let s = 0; s < 6; s++) {
          const y0 = h * (0.20 + s * 0.12);
          ctx.beginPath();
          for (let x = 0; x <= w; x += 8) {
            const nx = x / w, env = Math.sin(nx * Math.PI);
            const y = y0 + Math.sin(nx * 6.5 + t * (1.2 + s * 0.22) + s) * 18 * env + Math.cos(nx * 11 - t * 1.5) * 6 * env;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = s % 3 === 0 ? "#f5d08a" : (s % 3 === 1 ? "#58c9ec" : "#e38b5b");
          ctx.lineWidth = s === 2 ? 2.4 : 1.4; ctx.stroke();
        }
        for (let m = 0; m < 14; m++) {
          const mx = ((m * 0.19 + t * 0.03) % 1) * w, my = ((m * 0.31 - t * 0.02 + 10) % 1) * h;
          ctx.fillStyle = m % 2 === 0 ? "rgba(246,214,150,0.75)" : "rgba(88,201,236,0.75)";
          ctx.beginPath(); ctx.arc(mx, my, 1.5 + (m % 3) * 0.7, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      } else if (theme === "cathedral") {
        // Sunken Nave: Volumetric underwater god-rays + glowing rotating rose window + Gothic pointed arches
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, "#020714"); bg.addColorStop(0.55, "#061d36"); bg.addColorStop(1, "#020810");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
        const vx = w * 0.5, vy = h * 0.54;
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        for (let r = 0; r < 4; r++) {
          const rx = w * (0.2 + r * 0.2) + Math.sin(t * 0.6 + r) * 14;
          const rg = ctx.createLinearGradient(rx, 0, rx + 24, h);
          rg.addColorStop(0, "rgba(34, 211, 238, 0.18)"); rg.addColorStop(1, "transparent");
          ctx.fillStyle = rg;
          ctx.beginPath(); ctx.moveTo(rx - 10, 0); ctx.lineTo(rx + 12, 0); ctx.lineTo(rx + 42, h); ctx.lineTo(rx - 26, h); ctx.closePath(); ctx.fill();
        }
        const roseR = h * 0.24;
        const roseG = ctx.createRadialGradient(vx, vy - 16, 2, vx, vy - 16, roseR * 2.2);
        roseG.addColorStop(0, "rgba(129, 140, 248, 0.72)"); roseG.addColorStop(0.45, "rgba(34, 211, 238, 0.28)"); roseG.addColorStop(1, "transparent");
        ctx.fillStyle = roseG; ctx.beginPath(); ctx.arc(vx, vy - 16, roseR * 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.translate(vx, vy - 16); ctx.rotate(t * 0.15);
        ctx.strokeStyle = "rgba(186, 230, 253, 0.62)"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(0, 0, roseR * 0.72, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * roseR * 0.72, Math.sin(a) * roseR * 0.72); ctx.stroke(); }
        ctx.restore();
        for (let i = 0; i < 8; i++) {
          const z = ((i / 8 - t * 0.08) % 1 + 1) % 1, p = Math.pow(1 - z, 2.0);
          const hw = 18 + p * w * 0.52, fy = vy + 14 + p * h * 0.44, sy = vy - 10 - p * h * 0.20, ay = vy - 30 - p * h * 0.42;
          ctx.strokeStyle = `rgba(56, 189, 248, ${(0.16 + p * 0.78).toFixed(2)})`;
          ctx.lineWidth = 1.2 + p * 2.2;
          ctx.beginPath(); ctx.moveTo(vx - hw, fy); ctx.lineTo(vx - hw, sy);
          ctx.quadraticCurveTo(vx - hw * 0.7, ay + (sy - ay) * 0.2, vx, ay);
          ctx.quadraticCurveTo(vx + hw * 0.7, ay + (sy - ay) * 0.2, vx + hw, sy); ctx.lineTo(vx + hw, fy); ctx.stroke();
        }
      } else if (theme === "highway") {
        // Night Current: Neon twilight sky + wet asphalt reflections + warm sodium lamps + cyan speed streaks
        const vx = w * 0.5, hy = h * 0.44;
        const sky = ctx.createLinearGradient(0, 0, 0, hy);
        sky.addColorStop(0, "#02050d"); sky.addColorStop(1, "#0d2542");
        ctx.fillStyle = sky; ctx.fillRect(0, 0, w, hy);
        const road = ctx.createLinearGradient(0, hy, 0, h);
        road.addColorStop(0, "#071222"); road.addColorStop(1, "#020408");
        ctx.fillStyle = road; ctx.fillRect(0, hy, w, h - hy);
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        const hg = ctx.createRadialGradient(vx, hy, 2, vx, hy, w * 0.45);
        hg.addColorStop(0, "rgba(34, 230, 255, 0.55)"); hg.addColorStop(0.5, "rgba(255, 146, 43, 0.24)"); hg.addColorStop(1, "transparent");
        ctx.fillStyle = hg; ctx.fillRect(0, 0, w, h);
        [-2, -1, 0, 1, 2].forEach((off, idx) => {
          ctx.beginPath(); ctx.moveTo(vx + off * 4, hy); ctx.lineTo(vx + off * w * 0.38, h);
          ctx.strokeStyle = (idx === 0 || idx === 4) ? "rgba(255, 146, 43, 0.68)" : "rgba(34, 230, 255, 0.52)";
          ctx.lineWidth = idx === 2 ? 2 : 1.4; ctx.stroke();
        });
        for (let i = 0; i < 9; i++) {
          const z = ((i / 9 - t * 0.24) % 1 + 1) % 1, p = Math.pow(1 - z, 2.1);
          const y = hy + p * (h - hy), sp = 14 + p * w * 0.56, ly = hy - p * h * 0.36;
          ctx.fillStyle = `rgba(34, 230, 255, ${(0.25 + p * 0.72).toFixed(2)})`;
          ctx.fillRect(vx - 1.5 - p * 2, y, 3 + p * 4, 2 + p * 8);
          [-1, 1].forEach((s) => {
            const lx = vx + s * sp;
            const lg = ctx.createRadialGradient(lx, ly, 0.5, lx, ly, 6 + p * 14);
            lg.addColorStop(0, "#ffe0a3"); lg.addColorStop(0.45, "rgba(255, 146, 43, 0.55)"); lg.addColorStop(1, "transparent");
            ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, 6 + p * 14, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = `rgba(255, 146, 43, ${(0.14 + p * 0.36).toFixed(2)})`;
            ctx.fillRect(lx - 2 - p * 3, y, 4 + p * 6, 3 + p * 14);
          });
        }
        ctx.restore();
      } else if (theme === "spruce") {
        // Inside the Spruce: Golden amber concert cello chamber + curved wood ribs + F-hole light shafts + 4 vibrating strings
        const bg = ctx.createRadialGradient(w * 0.5, h * 0.44, 8, w * 0.5, h * 0.5, w * 0.72);
        bg.addColorStop(0, "#7c3f12"); bg.addColorStop(0.48, "#2b1407"); bg.addColorStop(1, "#090402");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
        for (let side = -1; side <= 1; side += 2) {
          for (let r = 0; r < 6; r++) {
            const xb = w * 0.5 + side * (w * (0.24 + r * 0.06));
            ctx.beginPath(); ctx.moveTo(xb, 0); ctx.quadraticCurveTo(xb - side * 26, h * 0.5, xb - side * 6, h);
            ctx.strokeStyle = `rgba(245, 166, 66, ${(0.20 - r * 0.025).toFixed(2)})`; ctx.lineWidth = 1.6; ctx.stroke();
          }
        }
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        [-1, 1].forEach((side) => {
          const fx = w * 0.5 + side * w * 0.24, fy = h * 0.25;
          const rg = ctx.createLinearGradient(fx, fy, fx - side * 24, h);
          rg.addColorStop(0, "rgba(255, 214, 134, 0.34)"); rg.addColorStop(1, "transparent");
          ctx.fillStyle = rg;
          ctx.beginPath(); ctx.moveTo(fx - 10, fy); ctx.lineTo(fx + 10, fy); ctx.lineTo(fx + 36 - side * 22, h); ctx.lineTo(fx - 36 - side * 22, h); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = "rgba(255, 226, 168, 0.75)"; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(fx, fy - 18); ctx.bezierCurveTo(fx + side * 14, fy - 4, fx - side * 14, fy + 10, fx, fy + 22); ctx.stroke();
        });
        for (let s = 0; s < 4; s++) {
          const sx = w * 0.5 + (s - 1.5) * 18;
          ctx.beginPath();
          for (let y = 0; y <= h; y += 8) {
            const yn = y / h, disp = Math.sin(yn * Math.PI * (2 + s) + t * (8 + s * 2)) * (5 + Math.sin(t + s) * 3) * Math.sin(yn * Math.PI);
            if (y === 0) ctx.moveTo(sx + disp, y); else ctx.lineTo(sx + disp, y);
          }
          ctx.strokeStyle = "rgba(245, 166, 66, 0.35)"; ctx.lineWidth = 5; ctx.stroke();
          ctx.strokeStyle = "#ffe8bc"; ctx.lineWidth = 1.8 - s * 0.22; ctx.stroke();
        }
        ctx.restore();
      } else {
        // Sound Playground 9 Signature Themes
        const bg = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.7);
        bg.addColorStop(0, "#101b32"); bg.addColorStop(1, "#04070f");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, col1 = accent || "#38bdf8", col2 = accent2 || "#a855f7";
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        if (theme === "sphere" || theme === "rings") {
          for (let r = 0; r < 5; r++) {
            const rad = 16 + r * 14;
            ctx.strokeStyle = r % 2 === 0 ? col1 : col2; ctx.globalAlpha = 0.65 - r * 0.08; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.ellipse(cx, cy, rad * 1.4, rad * (0.45 + 0.25 * Math.sin(t + r)), t * 0.2 * (r % 2 ? 1 : -1), 0, Math.PI * 2); ctx.stroke();
            const a = t * (1.2 + r * 0.3) + r;
            ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rad * 1.4, cy + Math.sin(a) * rad * 0.5, 3, 0, Math.PI * 2); ctx.fill();
          }
        } else if (theme === "tunnel") {
          for (let i = 0; i < 8; i++) {
            const p = ((i / 8 + t * 0.14) % 1), rad = 10 + p * Math.max(w, h) * 0.55;
            ctx.strokeStyle = i % 2 === 0 ? col1 : col2; ctx.globalAlpha = (1 - p) * 0.8; ctx.lineWidth = 1.6 + p * 2;
            ctx.beginPath(); ctx.arc(cx + Math.sin(t + i) * 14 * (1 - p), cy + Math.cos(t + i) * 8 * (1 - p), rad, 0, Math.PI * 2); ctx.stroke();
          }
        } else if (theme === "choir") {
          for (let i = 0; i < 8; i++) {
            const x = w * (0.14 + i * 0.103), mh = 34 + Math.abs(Math.sin(t * 1.6 + i * 0.8)) * (h * 0.52);
            const mg = ctx.createLinearGradient(x, h, x, h - mh);
            mg.addColorStop(0, "transparent"); mg.addColorStop(1, i % 2 === 0 ? col1 : col2);
            ctx.fillStyle = mg; ctx.fillRect(x - 7, h - mh, 14, mh);
          }
        } else if (theme === "wave" || theme === "swarm") {
          for (let i = 0; i < 12; i++) {
            const x = w * (0.1 + (i / 11) * 0.8), y = cy + Math.sin(t * (1.5 + i * 0.18) + i * 0.4) * (h * 0.32);
            ctx.strokeStyle = "rgba(255,255,255,0.22)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, y); ctx.stroke();
            ctx.fillStyle = i % 2 === 0 ? col1 : col2; ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
          }
        } else {
          for (let l = 0; l < 4; l++) {
            ctx.beginPath();
            for (let x = 0; x <= w; x += 8) {
              const nx = x / w, y = cy + (l - 1.5) * 16 + Math.sin(nx * (7 + l * 2) + t * (1.4 + l * 0.25)) * 20 * Math.sin(nx * Math.PI);
              if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = l % 2 === 0 ? col1 : col2; ctx.lineWidth = 2; ctx.stroke();
          }
        }
        ctx.restore();
      }
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        visible = !!(entries[0] && entries[0].isIntersecting);
        if (visible) { fit(); if (!rafId) rafId = requestAnimationFrame(draw); }
      }, { threshold: 0.04 });
      io.observe(canvas);
    } else {
      visible = true; fit(); rafId = requestAnimationFrame(draw);
    }
    document.addEventListener("visibilitychange", () => { if (!document.hidden && visible && !rafId) rafId = requestAnimationFrame(draw); });
  }

  window.PRIOVEX_PREVIEW = { attach: attachLiveCardPreview };

  // ==========================================================================
  // REGISTRY, FULLSCREEN, TUTORIAL, LIGHTWEIGHT TACTILE & LEGAL MODAL
  // ==========================================================================
  async function loadRegistry() {
    try {
      const res = await fetch(BASE + "/apps-registry.json", { cache: "no-cache" });
      if (res.ok) { const d = await res.json(); if (d && Array.isArray(d.apps)) return d; }
    } catch (e) {}
    return FALLBACK_REGISTRY;
  }

  function toggleFullscreen(targetEl) {
    const doc = document, el = targetEl || doc.documentElement;
    if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
      if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
      else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    } else {
      if (doc.exitFullscreen) doc.exitFullscreen().catch(() => {});
      else if (doc.webkitExitFullscreen) doc.webkitExitFullscreen();
    }
  }

  function createTutorialController(appMeta) {
    const steps = (appMeta && Array.isArray(appMeta.tutorial) && appMeta.tutorial.length) ? appMeta.tutorial : [
      { title: (appMeta && appMeta.title) || "PRIOVEX | LABS", body: "Put on stereo headphones for 3D HRTF binaural depth. Tap Play or drag directly on the canvas." },
      { title: "Universal Rec Studio & Fullscreen", body: "Use Rec Studio to capture Dual A+V (60fps HD), Visual Only, or Lossless 24/32-bit WAV, or tap Full for cinema mode." }
    ];
    let idx = 0, backdrop = document.getElementById("pvxTutorialBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div"); backdrop.id = "pvxTutorialBackdrop";
      backdrop.setAttribute("role", "dialog"); backdrop.setAttribute("aria-modal", "true");
      backdrop.innerHTML = `<div class="pvx-tut-card"><div class="pvx-tut-top"><a class="pvx-tut-brand" href="${HOME_HREF}" target="_top"><img src="${LOGO_WIDE_SRC}" alt="PRIOVEX | LABS" /></a><span class="pvx-tut-step-badge" id="pvxTutStepBadge">1 / 1</span></div><h3 class="pvx-tut-title" id="pvxTutTitle"></h3><p class="pvx-tut-body" id="pvxTutBody"></p><div class="pvx-tut-dots" id="pvxTutDots"></div><div class="pvx-tut-actions"><button type="button" class="pvx-tut-btn" id="pvxTutSkip">Close</button><div style="display:flex;gap:8px;"><button type="button" class="pvx-tut-btn" id="pvxTutPrev">Back</button><button type="button" class="pvx-tut-btn primary" id="pvxTutNext">Next</button></div></div></div>`;
      document.body.appendChild(backdrop);
    }
    const render = () => {
      const s = steps[idx];
      document.getElementById("pvxTutTitle").textContent = s.title;
      document.getElementById("pvxTutBody").textContent = s.body;
      document.getElementById("pvxTutStepBadge").textContent = `${idx + 1} / ${steps.length}`;
      const dots = document.getElementById("pvxTutDots"); dots.innerHTML = "";
      steps.forEach((_, i) => { const d = document.createElement("span"); d.className = "pvx-tut-dot" + (i <= idx ? " active" : ""); dots.appendChild(d); });
      document.getElementById("pvxTutPrev").disabled = idx === 0;
      document.getElementById("pvxTutNext").textContent = idx === steps.length - 1 ? "Start Creating" : "Next";
    };
    const close = () => { backdrop.classList.remove("open"); if (appMeta && appMeta.id) { try { localStorage.setItem("pvx_tut_seen_" + appMeta.id, "1"); } catch (e) {} } };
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
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!_tacCtx) _tacCtx = new AC();
      if (_tacCtx.state === "suspended") _tacCtx.resume();
      const now = _tacCtx.currentTime, osc = _tacCtx.createOscillator(), g = _tacCtx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(kind === "heavy" ? 118 : 165, now); osc.frequency.exponentialRampToValueAtTime(52, now + 0.04);
      g.gain.setValueAtTime(0.06, now); g.gain.exponentialRampToValueAtTime(0.0008, now + 0.045);
      osc.connect(g).connect(_tacCtx.destination); osc.start(now); osc.stop(now + 0.05);
    } catch (e) {}
  }

  function openLegalModal() {
    let modal = document.getElementById("pvxLegalBackdrop");
    if (!modal) {
      modal = document.createElement("div"); modal.id = "pvxLegalBackdrop";
      modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
      modal.style.cssText = "position:fixed;inset:0;z-index:100001;background:rgba(2,6,14,0.88);display:flex;align-items:center;justify-content:center;padding:18px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;";
      modal.innerHTML = `<div style="width:min(540px,100%);max-height:85vh;overflow-y:auto;background:linear-gradient(155deg,#0d1628 0%,#060b16 100%);border:1px solid rgba(56,189,248,0.34);border-radius:18px;padding:22px;color:#e6f3ff;box-shadow:0 24px 64px rgba(0,0,0,0.75);"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;"><strong style="font-size:0.95rem;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;">Legal, Intellectual Property &amp; Disclaimers</strong><button type="button" id="pvxLegalClose" style="background:rgba(15,23,42,0.9);border:1px solid rgba(148,163,184,0.28);color:#e2e8f0;border-radius:999px;padding:5px 12px;font-size:0.78rem;font-weight:700;cursor:pointer;">Close</button></div><div style="font-size:0.83rem;line-height:1.62;color:#cbd5e1;display:flex;flex-direction:column;gap:11px;"><p><strong style="color:#f8fafc;">1. Ownership, Copyright &amp; DMCA Notice:</strong> &copy; 2026 PRIOVEX&trade; / PRIOVEX | LABS&trade;. All rights reserved worldwide. All software architecture, Web Audio synthesis engines, VEXORA&trade; Audio Engine, LUMAVEX&trade; Algorithmic Visual Engine, UI designs, and assets are protected under U.S. and international copyright law (17 U.S.C. &sect; 101 et seq.). Unauthorized copying, scraping, cloning, reverse-engineering, or redistribution will be enforced via DMCA takedown notices and legal remedies.</p><p><strong style="color:#f8fafc;">2. Trademarks &amp; Trade Dress:</strong> PRIOVEX&trade;, PRIOVEX | LABS&trade;, Velvet Voltage&trade;, The Sunken Nave&trade;, Night Current&trade;, Inside the Spruce&trade;, VEXORA&trade;, LUMAVEX&trade;, the metallic hexagonal V-wave emblem, and official brand graphics are protected trademarks and trade dress.</p><p><strong style="color:#f8fafc;">3. Financial &amp; Global Intelligence Non-Advisory Disclaimer:</strong> All equity/options screeners, charting, GDELT conflict radar, and prediction feeds under PRIOVEX Markets &amp; Global Intelligence (markets.priovex.app) are strictly informational and never constitute financial, trading, tax, or legal advice.</p><p><strong style="color:#f8fafc;">4. Audio &amp; Photosensitivity Notice:</strong> 3D HRTF binaural studios generate spatial audio and 60fps reactive visuals. Use comfortable headphone volume and stop immediately if you experience discomfort or light sensitivity. Provided &ldquo;AS IS&rdquo;. See <a href="${BASE}/privacy.html" style="color:#38bdf8;text-decoration:underline;">Privacy Policy</a>.</p></div></div>`;
      document.body.appendChild(modal);
      modal.querySelector("#pvxLegalClose").addEventListener("click", () => { modal.style.display = "none"; });
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });
    } else { modal.style.display = "flex"; }
  }

  let _telPanel = null, _telRaf = null, _telOpen = false, _frames = 0, _lastTick = performance.now(), _fps = 60;
  function toggleTelemetryDrawer() {
    if (!_telPanel) {
      _telPanel = document.createElement("aside");
      _telPanel.style.cssText = "position:fixed;bottom:14px;right:14px;z-index:99995;width:min(310px,calc(100vw - 28px));background:rgba(5,11,22,0.96);border:1px solid rgba(56,189,248,0.38);border-radius:14px;padding:12px 14px;color:#e2f3ff;font-family:ui-monospace,monospace;font-size:11.5px;display:none;";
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
          const mem = (performance && performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) + " MB" : "N/A";
          const body = document.getElementById("pvxTelBody");
          if (body) body.innerHTML = `<div>FPS: <strong style="color:#22d3ee;">${_fps}</strong></div><div>DPR: <strong>${(window.devicePixelRatio||1).toFixed(2)}x</strong></div><div>VIEW: <strong>${window.innerWidth}×${window.innerHeight}</strong></div><div>CORE: <strong style="color:#34d399;">v0.05</strong></div><div>HEAP: <strong>${mem}</strong></div><div>HOST: <strong>${location.hostname||"local"}</strong></div>`;
        }
        _telRaf = requestAnimationFrame(step);
      };
      _telRaf = requestAnimationFrame(step);
    } else if (_telRaf) { cancelAnimationFrame(_telRaf); _telRaf = null; }
  }

  
  // ==========================================================================
  // VEXORA™ PROPRIETARY ENGINE — DYNAMIC POP-UP INFORMATIONAL CARD (?)
  // ==========================================================================
  window.PRIOVEX_VEXORA = (function () {
    const PILLARS = [
      {
        id: "seed", label: "01 Entry Seeding",
        title: "Unique Musical & Visual Seed Every Startup",
        body: "Every launch composes a fresh, music-theory-grounded combination of scale, Markov chord progression, melodic motif, tempo, color palette, and 60fps visual installation — opening smoothly on the ears with zero jarring low-end rumble.",
        spec: "Markov Voice-Leading · 6 Curated Modes · ↻ Instant Seed Reroll"
      },
      {
        id: "hrtf", label: "02 3D HRTF Audio",
        title: "True 3D HRTF Headphone Spatialization",
        body: "Individual instrument stems orbit dynamically around the listener in 360° binaural space paired with 4 procedural stereo convolver rooms — engineered specifically for over-ear and in-ear stereo headphones.",
        spec: "Web Audio HRTF Panner · 4 Procedural Stereo Convolver Rooms"
      },
      {
        id: "master", label: "03 Clean Mastering",
        title: "Zero-Distortion Studio Mastering Bus",
        body: "Every VEXORA™ studio enforces generous pre-bus headroom, 28–38 Hz sub-rumble filtering, 120 Hz LR4 mono-sub phase integrity, Butterworth filter gain compensation, click-free modulation ramps, and transparent brickwall limiting.",
        spec: "120 Hz Mono-Sub Crossover · Butterworth Q=0.707 · -1.8 dBFS Limiter"
      },
      {
        id: "tactile", label: "04 Tactile Stage",
        title: "Ultra-Responsive Direct-Canvas Play",
        body: "Coalesced pointer tracking and touch-action: none stages turn the entire viewport into a live musical instrument — strum cello strings, bow harmonic ribbons, or lock tone on default-latched XY pads with zero lag.",
        spec: "Coalesced Pointer Events · Default Latched XY · 60fps Capped DPR"
      },
      {
        id: "capture", label: "05 HD Capture",
        title: "Universal Studio Rec & Shared Sample Vault",
        body: "Capture Dual Audio + Video (60fps 16Mbps HD), Silent Visual Only, Lossless 24-bit / 32-bit Float Stereo WAV, or watermarked HD PNG frames locally with zero uploads — and share takes across studios via IndexedDB.",
        spec: "60fps HD Dual A+V · 24/32-bit WAV · Shared VelvetVoltageSampleVault"
      }
    ];

    const DEMO_SEEDS = [
      { name: "Lydian Horizon", mode: "F Lydian · 108 BPM", c1: "#f6d696", c2: "#38b29b", c3: "#e38b5b", spd: 1.0 },
      { name: "Amber Velvet",   mode: "D Minor · 114 BPM",  c1: "#e8b86d", c2: "#58c9ec", c3: "#c97a4b", spd: 1.15 },
      { name: "Aurora Drift",   mode: "C Dorian · 100 BPM", c1: "#38bdf8", c2: "#818cf8", c3: "#34d399", spd: 0.9 },
      { name: "Amethyst Bloom", mode: "A Minor · 116 BPM",  c1: "#c084fc", c2: "#f472b6", c3: "#38bdf8", spd: 1.25 },
      { name: "Spruce Chamber", mode: "D Dorian · 120 BPM", c1: "#f5a642", c2: "#ffd085", c3: "#49b6a8", spd: 1.1 }
    ];

    let backdrop = null, rafId = null, lastMs = 0, t = 0, activePillar = 0, seedIdx = 0;

    function detectCaps() {
      const hasAudio = !!(window.AudioContext || window.webkitAudioContext);
      const hasRec = typeof window.MediaRecorder !== "undefined";
      const hasVault = !!window.indexedDB;
      return [
        { k: "WEB AUDIO", v: hasAudio ? "READY" : "N/A" },
        { k: "3D HRTF", v: hasAudio ? "360° READY" : "N/A" },
        { k: "60FPS REC", v: hasRec ? "READY" : "WAV ONLY" },
        { k: "SAMPLE VAULT", v: hasVault ? "LOCAL IDB" : "TEMP" }
      ];
    }

    function renderPillar() {
      if (!backdrop) return;
      const p = PILLARS[activePillar];
      backdrop.querySelectorAll(".vx-p-btn").forEach((b, i) => b.classList.toggle("active", i === activePillar));
      const box = backdrop.querySelector("#vxDetailBox");
      if (box) {
        box.innerHTML = `<strong>${p.title}</strong><p>${p.body}</p><span class="vx-spec-tag">${p.spec}</span>`;
      }
    }

    function rollSeed() {
      seedIdx = (seedIdx + 1) % DEMO_SEEDS.length;
      const s = DEMO_SEEDS[seedIdx];
      const sr = backdrop && backdrop.querySelector("#vxSeedReadout");
      if (sr) sr.textContent = `Seed: ${s.name} · ${s.mode}`;
      if (window.PRIOVEX_TACTILE) window.PRIOVEX_TACTILE.pulse("light");
    }

    function drawBanner(now) {
      if (!backdrop || !backdrop.classList.contains("open") || document.hidden) { rafId = null; return; }
      rafId = requestAnimationFrame(drawBanner);
      if (now - lastMs < 33) return;
      lastMs = now;
      const cv = backdrop.querySelector("#vxBannerCanvas");
      if (!cv) return;
      const rect = cv.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const tw = Math.floor(rect.width * dpr), th = Math.floor(rect.height * dpr);
      if (cv.width !== tw || cv.height !== th) { cv.width = tw; cv.height = th; }
      const c = cv.getContext("2d", { alpha: false });
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = rect.width, h = rect.height, sd = DEMO_SEEDS[seedIdx];
      t += 0.032 * sd.spd;

      const bg = c.createRadialGradient(w * 0.5, h * 0.5, 6, w * 0.5, h * 0.5, w * 0.68);
      bg.addColorStop(0, "#121d35"); bg.addColorStop(1, "#040710");
      c.fillStyle = bg; c.fillRect(0, 0, w, h);

      c.save(); c.globalCompositeOperation = "lighter";
      const cols = [sd.c1, sd.c2, sd.c3];
      for (let l = 0; l < 4; l++) {
        c.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const nx = x / w, env = Math.sin(nx * Math.PI);
          const y = h * (0.36 + l * 0.09) + Math.sin(nx * (6 + l * 2.2) + t * (1.2 + l * 0.25)) * 18 * env + Math.cos(nx * 11 - t * 1.4) * 5 * env;
          if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.strokeStyle = cols[l % 3]; c.globalAlpha = 0.65 - l * 0.1; c.lineWidth = l === 0 ? 2.2 : 1.4; c.stroke();
      }
      for (let k = 0; k < 5; k++) {
        const a = t * (0.9 + k * 0.2) + k * 1.3;
        const ox = w * 0.5 + Math.cos(a) * (w * 0.28), oy = h * 0.48 + Math.sin(a * 1.4) * (h * 0.22);
        c.fillStyle = cols[k % 3]; c.globalAlpha = 0.85;
        c.beginPath(); c.arc(ox, oy, 2.4 + (k % 2), 0, Math.PI * 2); c.fill();
      }
      c.restore();
    }

    function ensureModal() {
      if (backdrop) return;
      backdrop = document.createElement("div");
      backdrop.id = "pvxVexoraBackdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      backdrop.setAttribute("aria-label", "About PRIOVEX VEXORA Engine");
      const capsHtml = detectCaps().map(c => `<div class="vx-cap-cell">${c.k}<b>${c.v}</b></div>`).join("");
      const pillsHtml = PILLARS.map((p, i) => `<button type="button" class="vx-p-btn${i === 0 ? " active" : ""}" data-vxp="${i}">${p.label}</button>`).join("");
      const sd0 = DEMO_SEEDS[0];
      backdrop.innerHTML = `
        <div class="vx-card">
          <div class="vx-stage-wrap">
            <canvas id="vxBannerCanvas"></canvas>
            <div class="vx-stage-hud">
              <div class="vx-top-row">
                <span class="vx-chip">&#127911; PRIOVEX PROPRIETARY ENGINE &middot; v0.05</span>
                <button type="button" class="vx-close" id="vxCloseBtn">Done</button>
              </div>
              <div class="vx-title-row">
                <h3>VEXORA&trade;</h3>
                <span class="vx-seed-readout" id="vxSeedReadout">Seed: ${sd0.name} &middot; ${sd0.mode}</span>
              </div>
            </div>
          </div>
          <div class="vx-body">
            <p class="vx-lead"><strong style="color:#fff;">PRIOVEX VEXORA&trade;</strong> is our unified generative 3D audio-visual engine — fusing music-theory harmonic startup seeding, 360&deg; HRTF headphone binaural synthesis, zero-distortion mastering, and live touch-reactive art worlds into every PRIOVEX | LABS studio.</p>
            <div class="vx-pillars-bar">${pillsHtml}</div>
            <div class="vx-detail-box" id="vxDetailBox"></div>
            <div class="vx-caps">${capsHtml}</div>
            <div class="vx-foot-actions">
              <button type="button" class="vx-roll-btn" id="vxRollSeedBtn">&#8635; Roll Sample VEXORA&trade; Seed</button>
              <a href="${BASE}/velvet-voltage.html" class="vx-launch-btn">Experience Velvet Voltage &rarr;</a>
            </div>
            <div class="vx-ip-line">VEXORA&trade; and its generative audio-visual seeding, synthesis, and spatial rendering architecture are proprietary technologies of PRIOVEX&trade; / PRIOVEX | LABS&trade;.</div>
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);

      const close = () => {
        backdrop.classList.remove("open");
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      };
      backdrop.querySelector("#vxCloseBtn").addEventListener("click", close);
      backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
      backdrop.querySelector("#vxRollSeedBtn").addEventListener("click", rollSeed);
      backdrop.querySelectorAll(".vx-p-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activePillar = Number(btn.getAttribute("data-vxp")) || 0;
          renderPillar();
        });
      });
      window.addEventListener("keydown", (e) => { if (e.key === "Escape" && backdrop.classList.contains("open")) close(); });
    }

    function openInfo(startPillar) {
      ensureModal();
      if (typeof startPillar === "number") activePillar = startPillar;
      seedIdx = Math.floor(Math.random() * DEMO_SEEDS.length);
      const sd = DEMO_SEEDS[seedIdx];
      const sr = backdrop.querySelector("#vxSeedReadout");
      if (sr) sr.textContent = `Seed: ${sd.name} · ${sd.mode}`;
      renderPillar();
      backdrop.classList.add("open");
      if (!rafId) rafId = requestAnimationFrame(drawBanner);
    }

    return { openInfo };
  })();

  
  // ==========================================================================
  // LUMAVEX™ ALGORITHMIC VISUAL ENGINE & DYNAMIC POP-UP INFO CARD (?)
  // Deterministic PRNG + Color Harmony Theory + 3-Layer Procedural Geometry
  // ==========================================================================
  window.PRIOVEX_LUMAVEX = (function () {
    const HARMONIES = [
      { id: "analogous",   name: "Analogous Nocturne",  offsets: [0, 28, -24] },
      { id: "splitcomp",   name: "Split-Comp Twilight", offsets: [0, 150, 210] },
      { id: "golden",      name: "Golden-Angle Prism",  offsets: [0, 137.5, 275] },
      { id: "triadic",     name: "Triadic Studio",      offsets: [0, 115, 235] },
      { id: "monolux",     name: "Obsidian Mono-Lux",   offsets: [0, 12, -10] }
    ];
    const ATMOSPHERES = [
      { id: "godrays", name: "Volumetric Shafts" },
      { id: "caustics", name: "Acoustic Caustics" },
      { id: "nebula", name: "Harmonic Nebula" },
      { id: "horizon", name: "Twilight Horizon" }
    ];
    const GEOMETRIES = [
      { id: "lissajous",   name: "3D Lissajous Knot" },
      { id: "phyllotaxis", name: "Golden Phyllotaxis" },
      { id: "chladni",     name: "Chladni Nodal Plate" },
      { id: "catenary",    name: "Catenary Silk Harp" },
      { id: "mandala",     name: "Sacred Symmetry" },
      { id: "orbital",     name: "Gyroscopic Rings" }
    ];

    function mulberry32(a) {
      let t = a >>> 0;
      return function () {
        t = (t + 0x6D2B79F5) >>> 0;
        let r = Math.imul(t ^ (t >>> 15), 1 | t);
        r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
        return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
      };
    }

    function hslToHex(h, s, l) {
      const hh = ((h % 360) + 360) % 360;
      const ss = Math.max(0, Math.min(100, s)) / 100;
      const ll = Math.max(0, Math.min(100, l)) / 100;
      const c = (1 - Math.abs(2 * ll - 1)) * ss;
      const x = c * (1 - Math.abs(((hh / 60) % 2) - 1));
      const m = ll - c / 2;
      let r = 0, g = 0, b = 0;
      if (hh < 60) { r = c; g = x; }
      else if (hh < 120) { r = x; g = c; }
      else if (hh < 180) { g = c; b = x; }
      else if (hh < 240) { g = x; b = c; }
      else if (hh < 300) { r = x; b = c; }
      else { r = c; b = x; }
      const toH = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
      return "#" + toH(r) + toH(g) + toH(b);
    }

    function hexRgb(hex) {
      const cl = String(hex || "#38bdf8").replace("#", "");
      const n = parseInt(cl.length === 3 ? cl.split("").map((c) => c + c).join("") : cl, 16) || 0x38bdf8;
      return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
    }

    function rgbaHex(hex, a) {
      const { r, g, b } = hexRgb(hex);
      return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
    }

    function createSeed(seedInt) {
      const num = (typeof seedInt === "number" && Number.isFinite(seedInt))
        ? (seedInt >>> 0)
        : ((Date.now() ^ Math.floor(Math.random() * 0xFFFFFFFF)) >>> 0);
      const rand = mulberry32(num);
      const harmony = HARMONIES[Math.floor(rand() * HARMONIES.length)];
      const atmosphere = ATMOSPHERES[Math.floor(rand() * ATMOSPHERES.length)];
      const geometry = GEOMETRIES[Math.floor(rand() * GEOMETRIES.length)];

      // Curated dark-luxury base hue ranges (avoids muddy yellow-greens)
      const luxuryHues = [28, 38, 178, 198, 215, 258, 282, 332];
      const baseHue = (luxuryHues[Math.floor(rand() * luxuryHues.length)] + (rand() * 24 - 12) + 360) % 360;
      const sat = harmony.id === "monolux" ? (54 + rand() * 18) : (68 + rand() * 18);

      const h1 = (baseHue + harmony.offsets[0] + 360) % 360;
      const h2 = (baseHue + harmony.offsets[1] + 360) % 360;
      const h3 = (baseHue + harmony.offsets[2] + 360) % 360;

      const palette = {
        bg1: hslToHex(h1, 34, 11),
        bg2: hslToHex(h1, 42, 4),
        p1:  hslToHex(h1, sat, 66),
        p2:  hslToHex(h2, Math.min(86, sat + 4), 62),
        p3:  hslToHex(h3, Math.min(90, sat + 8), 72)
      };

      const symChoices = [6, 8, 10, 12, 14];
      const symmetry = symChoices[Math.floor(rand() * symChoices.length)];
      const ratioPairs = [[2, 3], [3, 4], [3, 5], [4, 5], [5, 6]];
      const ratio = ratioPairs[Math.floor(rand() * ratioPairs.length)];
      const hash = "LMX-" + (num & 0xFFFF).toString(16).toUpperCase().padStart(4, "0");

      // Pre-allocate lightweight particle bank (zero per-frame allocations)
      const particles = [];
      for (let i = 0; i < 64; i++) {
        particles.push({
          x: rand(), y: rand(),
          r: 1.0 + rand() * 2.2,
          ph: rand() * Math.PI * 2,
          vx: (rand() - 0.5) * 0.0005,
          vy: -0.0002 - rand() * 0.0005,
          ci: i % 3
        });
      }

      return {
        num, hash,
        harmony: harmony.name, harmonyId: harmony.id,
        atmosphere: atmosphere.name, atmosphereId: atmosphere.id,
        geometry: geometry.name, geometryId: geometry.id,
        symmetry, ratioA: ratio[0], ratioB: ratio[1],
        chladniN: 2 + Math.floor(rand() * 4),
        chladniM: 3 + Math.floor(rand() * 4),
        rayTilt: (rand() - 0.5) * 0.42,
        ringCount: 4 + Math.floor(rand() * 4),
        spinDir: rand() > 0.5 ? 1 : -1,
        flowFreq: 0.75 + rand() * 0.55,
        palette,
        particles
      };
    }

    // Studio-tailored algorithmic variation (preserves each studio's iconic theme while randomizing mood/geometry!)
    function createStudioVariation(studioId) {
      const seed = createSeed();
      const rand = mulberry32(seed.num ^ 0x9E3779B9);
      if (studioId === "sunken-nave") {
        const hues = [188, 198, 212, 232, 168];
        const hA = hues[Math.floor(rand() * hues.length)] + (rand() * 14 - 7);
        const hB = (hA + 44 + rand() * 30) % 360;
        const c1 = hexRgb(hslToHex(hA, 78, 56));
        const c2 = hexRgb(hslToHex(hB, 74, 68));
        const c3 = hexRgb(hslToHex((hA - 28 + 360) % 360, 72, 54));
        return {
          hash: seed.hash,
          label: seed.harmony + " · " + seed.atmosphere,
          c1, c2, c3,
          rayCount: 4 + Math.floor(rand() * 4),
          roseSpokes: [8, 10, 12, 16][Math.floor(rand() * 4)],
          raySway: 18 + rand() * 26,
          spinSign: rand() > 0.5 ? 1 : -1
        };
      }
      if (studioId === "night-current") {
        const pairIdx = Math.floor(rand() * 4);
        const pairs = [
          { h1: 188, h2: 28,  name: "Sodium Cyan" },
          { h1: 204, h2: 334, name: "Neon Dusk" },
          { h1: 168, h2: 42,  name: "Emerald Amber" },
          { h1: 266, h2: 190, name: "Ultraviolet Mist" }
        ];
        const p = pairs[pairIdx];
        const c1 = hexRgb(hslToHex(p.h1 + (rand() * 12 - 6), 86, 58));
        const c2 = hexRgb(hslToHex(p.h2 + (rand() * 12 - 6), 88, 60));
        return {
          hash: seed.hash,
          label: p.name + " · " + seed.hash,
          c1, c2,
          skyBot: hslToHex(p.h1, 56, 13),
          rainTilt: 2.0 + rand() * 2.6,
          beaconOrbit: 0.22 + rand() * 0.1
        };
      }
      // Inside the Spruce
      const spruceModes = [
        { h1: 34, h2: 172, name: "Cremona Amber" },
        { h1: 24, h2: 44,  name: "Cedar Honey" },
        { h1: 38, h2: 194, name: "Alpine Gold" },
        { h1: 16, h2: 36,  name: "Rosewood Flame" }
      ];
      const sm = spruceModes[Math.floor(rand() * spruceModes.length)];
      const c1 = hexRgb(hslToHex(sm.h1, 86, 58));
      const c2 = hexRgb(hslToHex(sm.h2, 62, 54));
      return {
        hash: seed.hash,
        label: sm.name + " · " + seed.hash,
        c1, c2,
        ribCount: 8 + Math.floor(rand() * 5),
        swayAmp: 16 + rand() * 18,
        ringCount: 3 + Math.floor(rand() * 2)
      };
    }

    // Main 3-Layer Algorithmic Renderer (Zero ctx.filter, Zero shadowBlur, 60fps GPU-clean!)
    function render(ctx, W, H, t, seed, audio, opts) {
      if (!ctx || !seed) return;
      const a = audio || {};
      const sub = a.sub || 0.16, bass = a.bass || 0.16, mid = a.mid || 0.14, air = a.air || 0.10;
      const bins = a.bins || null;
      const ptr = a.pointer || { x: 0.5, y: 0.5, active: false };
      const pal = (opts && opts.palette) || seed.palette;
      const bloom = (opts && typeof opts.bloom === "number") ? opts.bloom : 1.0;
      const partScale = (opts && typeof opts.particles === "number") ? opts.particles : 0.85;
      const cx = W * 0.5, cy = H * 0.5;
      const minD = Math.min(W, H);
      const cols = [pal.p1, pal.p2, pal.p3];

      const strokeGlow = (col, lw, alpha) => {
        if (bloom > 0.15) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = Math.min(0.36, 0.17 * bloom);
          ctx.strokeStyle = col;
          ctx.lineWidth = lw * (2.6 + bloom * 1.2);
          ctx.stroke();
          ctx.restore();
        }
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = col;
        ctx.lineWidth = lw;
        ctx.stroke();
        ctx.restore();
      };

      // LAYER 1: ATMOSPHERIC FIELD
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      if (seed.atmosphereId === "godrays") {
        for (let i = 0; i < 4; i++) {
          const ang = seed.rayTilt + (i - 1.5) * 0.24 + Math.sin(t * 0.22 + i) * 0.08;
          const bw = W * (0.10 + mid * 0.05);
          const g = ctx.createLinearGradient(cx, 0, cx + Math.sin(ang) * H, H);
          g.addColorStop(0, rgbaHex(cols[i % 2], 0.12 + bass * 0.07));
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(cx + (i - 1.5) * W * 0.17 - bw * 0.4, 0);
          ctx.lineTo(cx + (i - 1.5) * W * 0.17 + bw * 0.4, 0);
          ctx.lineTo(cx + Math.sin(ang) * H + bw * 1.1, H);
          ctx.lineTo(cx + Math.sin(ang) * H - bw * 1.1, H);
          ctx.closePath(); ctx.fill();
        }
      } else if (seed.atmosphereId === "caustics") {
        for (let l = 0; l < 4; l++) {
          const y0 = H * (0.22 + l * 0.19);
          ctx.beginPath();
          for (let x = 0; x <= W; x += 14) {
            const nx = x / W;
            const y = y0 + Math.sin(nx * 7.5 + t * (0.8 + l * 0.18)) * (16 + mid * 28) + Math.cos(nx * 13 - t * 1.1) * (8 + bass * 16);
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = rgbaHex(cols[l % 3], 0.14 + mid * 0.12);
          ctx.lineWidth = 3.2; ctx.stroke();
        }
      } else if (seed.atmosphereId === "horizon") {
        const hy = H * 0.54;
        const hg = ctx.createRadialGradient(cx, hy, 4, cx, hy, W * 0.56);
        hg.addColorStop(0, rgbaHex(pal.p1, 0.28 + sub * 0.18));
        hg.addColorStop(0.5, rgbaHex(pal.p2, 0.10 + mid * 0.08));
        hg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = hg; ctx.fillRect(0, 0, W, H);
      } else {
        for (let b = 0; b < 3; b++) {
          const bx = cx + Math.cos(t * 0.28 + b * 2.1) * W * 0.22;
          const by = cy + Math.sin(t * 0.22 + b * 1.7) * H * 0.18;
          const br = minD * (0.34 + sub * 0.14);
          const ng = ctx.createRadialGradient(bx, by, 4, bx, by, br);
          ng.addColorStop(0, rgbaHex(cols[b], 0.20 + bass * 0.12));
          ng.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = ng; ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();

      // LAYER 2: HARMONIC GEOMETRY CORE
      const rad = minD * (0.30 + sub * 0.09);
      if (seed.geometryId === "lissajous") {
        for (let k = 0; k < 3; k++) {
          ctx.beginPath();
          const phase = t * (0.65 + k * 0.14) * seed.spinDir + k * 0.8;
          const rScale = rad * (0.76 + k * 0.14);
          for (let i = 0; i <= 140; i++) {
            const u = (i / 140) * Math.PI * 2;
            const bVal = bins ? bins[i % bins.length] : (0.12 + 0.08 * Math.sin(u * 4 + t));
            const rr = rScale * (1 + bVal * 0.28);
            const x = cx + Math.sin(u * seed.ratioA + phase) * rr * 1.15;
            const y = cy + Math.sin(u * seed.ratioB - phase * 0.7) * rr * 0.82;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          strokeGlow(cols[k], 1.8 - k * 0.25, 0.84 - k * 0.14);
        }
      } else if (seed.geometryId === "phyllotaxis") {
        const goldenAngle = 2.399963229728653;
        const count = Math.min(180, Math.max(70, Math.round(130 * Math.max(0.45, partScale))));
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        for (let i = 1; i <= count; i++) {
          const frac = i / count;
          const ang = i * goldenAngle + t * 0.35 * seed.spinDir;
          const bVal = bins ? bins[i % bins.length] : 0.15;
          const r = Math.sqrt(frac) * rad * (1.28 + sub * 0.22 + bVal * 0.18);
          const x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r;
          ctx.fillStyle = cols[i % 3];
          ctx.globalAlpha = (1 - frac * 0.55) * (0.55 + mid * 0.45);
          ctx.beginPath(); ctx.arc(x, y, 2.0 + (1 - frac) * 3.4 + bVal * 3.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      } else if (seed.geometryId === "chladni") {
        for (let r = 0; r < seed.ringCount; r++) {
          const baseR = minD * (0.09 + r * 0.062) * (1 + sub * 0.16);
          ctx.beginPath();
          for (let i = 0; i <= 96; i++) {
            const a = (i / 96) * Math.PI * 2;
            const bVal = bins ? bins[(i + r * 7) % bins.length] : 0.14;
            const nodal = Math.cos(a * seed.chladniN + t * 0.6 * seed.spinDir) * Math.cos(a * seed.chladniM - t * 0.45);
            const rr = baseR + nodal * (14 + mid * 34) + bVal * 26;
            const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.closePath();
          strokeGlow(cols[r % 3], 1.5, 0.78 - r * 0.08);
        }
      } else if (seed.geometryId === "catenary") {
        const strands = 7;
        for (let s = 0; s < strands; s++) {
          const u = s / (strands - 1);
          const y0 = H * (0.20 + u * 0.60);
          ctx.beginPath();
          for (let x = 0; x <= W; x += 12) {
            const nx = x / W, env = Math.sin(nx * Math.PI);
            const bVal = bins ? bins[Math.floor(nx * (bins.length - 1))] : 0.14;
            const y = y0 + Math.sin(nx * Math.PI * (2 + (s % 3)) + t * (1.0 + s * 0.18)) * (16 + mid * 44) * env
              + Math.cos(nx * 9 - t * 1.4 + s) * (8 + bVal * 42) * env;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          strokeGlow(cols[s % 3], 1.6 - (s % 2) * 0.3, 0.78 - u * 0.14);
        }
      } else if (seed.geometryId === "mandala") {
        const folds = seed.symmetry;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.16 * seed.spinDir);
        for (let f = 0; f < folds; f++) {
          ctx.save(); ctx.rotate((f / folds) * Math.PI * 2);
          if (f % 2 === 1) ctx.scale(1, -1);
          ctx.beginPath(); ctx.moveTo(0, 0);
          for (let i = 1; i <= 16; i++) {
            const frac = i / 16;
            const bVal = bins ? bins[(i * 3) % bins.length] : 0.15;
            ctx.lineTo(frac * rad * 1.25 * (0.9 + sub * 0.2), Math.sin(frac * 6.2 + t * 1.6) * (14 + bVal * 48));
          }
          strokeGlow(cols[f % 3], 1.45, 0.76);
          ctx.restore();
        }
        ctx.restore();
      } else {
        // Gyroscopic 3D Orbital Rings
        for (let r = 0; r < seed.ringCount; r++) {
          const rr = minD * (0.14 + r * 0.068) * (1 + sub * 0.12);
          const tilt = 0.32 + 0.38 * Math.sin(t * 0.55 + r * 0.9);
          const rot = t * (0.24 + r * 0.07) * (r % 2 === 0 ? 1 : -1) * seed.spinDir;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rr * 1.32, rr * tilt, rot, 0, Math.PI * 2);
          strokeGlow(cols[r % 3], 1.55, 0.76 - r * 0.07);
          const orbA = t * (1.1 + r * 0.25) * seed.spinDir + r * 1.2;
          const ox = cx + Math.cos(orbA) * rr * 1.32 * Math.cos(rot) - Math.sin(orbA) * rr * tilt * Math.sin(rot);
          const oy = cy + Math.cos(orbA) * rr * 1.32 * Math.sin(rot) + Math.sin(orbA) * rr * tilt * Math.cos(rot);
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(ox, oy, 2.6 + bass * 2.4, 0, Math.PI * 2); ctx.fill();
        }
      }

      // LAYER 3: AUDIO-COUPLED KINETIC PARTICLES + TOUCH GRAVITY
      const pN = Math.floor(seed.particles.length * Math.max(0.25, partScale));
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < pN; i++) {
        const pt = seed.particles[i];
        if (ptr.active) {
          const dx = ptr.x - pt.x, dy = ptr.y - pt.y, d2 = dx * dx + dy * dy + 0.005;
          if (d2 < 0.08) { pt.x += (dx * 0.002 - dy * 0.0015) / (d2 * 18); pt.y += (dy * 0.002 + dx * 0.0015) / (d2 * 18); }
        }
        pt.x = (pt.x + pt.vx * seed.flowFreq + Math.sin(t * 0.6 + pt.ph) * 0.00025 + 1) % 1;
        pt.y = (pt.y + pt.vy * (1 + bass * 1.3) + 1) % 1;
        const glow = 0.28 + 0.62 * Math.abs(Math.sin(t * 1.9 + pt.ph)) + air * 0.45;
        ctx.fillStyle = cols[pt.ci];
        ctx.globalAlpha = Math.min(0.95, glow * 0.75);
        ctx.beginPath(); ctx.arc(pt.x * W, pt.y * H, pt.r * (1 + sub * 0.5), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Dynamic LUMAVEX™ Pop-Up Informational Card (?)
    const PILLARS = [
      {
        id: "harmony", label: "01 Color Harmony",
        title: "Algorithmic Color Harmony Grammar",
        body: "Just as VEXORA™ obeys musical scales so notes never clash, LUMAVEX™ synthesizes every startup palette using studio-calibrated color harmony theory (Analogous Nocturne, Split-Complementary Twilight, Golden-Angle Prism, Triadic, and Obsidian Mono-Lux).",
        spec: "Mulberry32 PRNG · Dark-Obsidian Calibrated · Zero Muddy Clash"
      },
      {
        id: "layers", label: "02 3-Layer Grammar",
        title: "Multi-Layer Procedural Art Composer",
        body: "Each visual seed independently composes an Atmospheric Field (volumetric shafts, caustics, nebula, twilight horizon), a Harmonic Geometry Core (Lissajous knots, golden phyllotaxis, Chladni nodal plates, catenary harp, mandala, gyroscopic rings), and Kinetic Particles.",
        spec: "4 Atmospheric Fields × 6 Harmonic Geometries × N-Fold Symmetry"
      },
      {
        id: "coupling", label: "03 Audio Coupling",
        title: "Real-Time Band-Split Audio Reactivity",
        body: "Sub-bass drives radial breathing and bloom, midrange frequencies sculpt harmonic curvature and velocity, and high-frequency air illuminates micro-particles — tightly locked to VEXORA™ arrangement phases (Pulse → Bloom → Euphoria → Drift).",
        spec: "Sub / Bass / Mid / Air Band Envelope Followers · Zero Jitter"
      },
      {
        id: "tactile", label: "04 Tactile Physics",
        title: "Zero-Latency Interactive Touch Swirl",
        body: "Drag or tap directly on any studio stage to inject gravitational particle vortices, harmonic ripples, and coalesced silk trails without stealing frame time from audio synthesis.",
        spec: "Coalesced Pointer Events · touch-action: none · Instant Feedback"
      },
      {
        id: "perf", label: "05 60fps Clean GPU",
        title: "Blazing-Fast, Lag-Free Rendering Architecture",
        body: "Built strictly without CPU software filters, without heavy backdrop-filter blur over 60fps canvases, without per-frame layout reflows, and with DPR capped cleanly at 1.5x + IntersectionObserver idle pausing.",
        spec: "60fps Capped DPR · Zero ctx.filter · 0% Idle CPU Off-Screen"
      }
    ];

    let modal = null, rafId = null, lastMs = 0, animT = 0, activePillar = 0, previewSeed = null;

    function syncDnaUI() {
      if (!modal || !previewSeed) return;
      const dnaEl = modal.querySelector("#lxDnaStrip");
      const hashEl = modal.querySelector("#lxSeedHash");
      if (hashEl) hashEl.textContent = previewSeed.hash;
      if (dnaEl) {
        dnaEl.innerHTML =
          `<span class="lx-dna-chip">Harmony: ${previewSeed.harmony}</span>` +
          `<span class="lx-dna-chip">Field: ${previewSeed.atmosphere}</span>` +
          `<span class="lx-dna-chip">Core: ${previewSeed.geometry}</span>` +
          `<span class="lx-dna-chip">${previewSeed.symmetry}-Fold</span>`;
      }
    }

    function renderPillar() {
      if (!modal) return;
      const p = PILLARS[activePillar];
      modal.querySelectorAll(".vx-p-btn").forEach((b, i) => b.classList.toggle("active", i === activePillar));
      const box = modal.querySelector("#lxDetailBox");
      if (box) box.innerHTML = `<strong>${p.title}</strong><p>${p.body}</p><span class="vx-spec-tag">${p.spec}</span>`;
    }

    function drawPreview(now) {
      if (!modal || !modal.classList.contains("open") || document.hidden) { rafId = null; return; }
      rafId = requestAnimationFrame(drawPreview);
      if (now - lastMs < 33) return;
      lastMs = now;
      const cv = modal.querySelector("#lxPreviewCanvas");
      if (!cv || !previewSeed) return;
      const rect = cv.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const tw = Math.floor(rect.width * dpr), th = Math.floor(rect.height * dpr);
      if (cv.width !== tw || cv.height !== th) { cv.width = tw; cv.height = th; }
      const c = cv.getContext("2d", { alpha: false });
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      animT += 0.028;
      const w = rect.width, h = rect.height;
      const bg = c.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, w * 0.72);
      bg.addColorStop(0, previewSeed.palette.bg1); bg.addColorStop(1, previewSeed.palette.bg2);
      c.fillStyle = bg; c.fillRect(0, 0, w, h);
      render(c, w, h, animT, previewSeed, {
        sub: 0.22 + 0.14 * Math.sin(animT * 1.8),
        bass: 0.20 + 0.12 * Math.cos(animT * 1.4),
        mid: 0.24 + 0.14 * Math.sin(animT * 1.1),
        air: 0.18 + 0.10 * Math.cos(animT * 2.2)
      }, { bloom: 0.9, particles: 0.75 });
    }

    function ensureModal() {
      if (modal) return;
      modal = document.createElement("div");
      modal.id = "pvxLumavexBackdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "About PRIOVEX LUMAVEX Algorithmic Visual Engine");
      const pillsHtml = PILLARS.map((p, i) => `<button type="button" class="vx-p-btn${i === 0 ? " active" : ""}" data-lxp="${i}">${p.label}</button>`).join("");
      modal.innerHTML = `
        <div class="vx-card" style="border-color:rgba(192,132,252,0.48);">
          <div class="vx-stage-wrap" style="height:142px;border-bottom-color:rgba(192,132,252,0.28);">
            <canvas id="lxPreviewCanvas"></canvas>
            <div class="vx-stage-hud">
              <div class="vx-top-row">
                <span class="vx-chip" style="border-color:rgba(192,132,252,0.45);color:#e9d5ff;">ALGORITHMIC VISUAL ENGINE &middot; v0.05</span>
                <button type="button" class="vx-close" id="lxCloseBtn">Done</button>
              </div>
              <div class="vx-title-row">
                <h3 style="background:linear-gradient(90deg,#fdf2f8 0%,#f472b6 36%,#c084fc 68%,#38bdf8 100%);-webkit-background-clip:text;background-clip:text;color:transparent;">LUMAVEX&trade;</h3>
                <span class="vx-seed-readout" id="lxSeedHash" style="color:#e9d5ff;">LMX-0000</span>
              </div>
            </div>
          </div>
          <div class="vx-body">
            <p class="vx-lead"><strong style="color:#fff;">PRIOVEX LUMAVEX&trade;</strong> is the algorithmic visual twin to VEXORA&trade; — synthesizing a fresh, mathematically harmonious multi-layer 60fps art world on every startup using color harmony theory, harmonic geometry, and real-time audio-band coupling.</p>
            <div class="lx-dna-strip" id="lxDnaStrip"></div>
            <div class="vx-pillars-bar">${pillsHtml}</div>
            <div class="vx-detail-box" id="lxDetailBox" style="border-color:rgba(192,132,252,0.24);"></div>
            <div class="vx-foot-actions">
              <button type="button" class="vx-roll-btn" id="lxMutateBtn" style="border-color:rgba(192,132,252,0.6);background:rgba(192,132,252,0.16);color:#f3e8ff;">&#8635; Mutate Live Visual Seed</button>
              <a href="${BASE}/velvet-voltage.html" class="vx-launch-btn" style="background:linear-gradient(135deg,#c084fc,#38bdf8);">Launch Live Studio &rarr;</a>
            </div>
            <div class="vx-ip-line">LUMAVEX&trade; and its procedural color harmony, multi-layer geometric grammar, and audio-coupled rendering pipeline are proprietary technologies of PRIOVEX&trade; / PRIOVEX | LABS&trade;.</div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const close = () => {
        modal.classList.remove("open");
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      };
      modal.querySelector("#lxCloseBtn").addEventListener("click", close);
      modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
      modal.querySelector("#lxMutateBtn").addEventListener("click", () => {
        previewSeed = createSeed();
        syncDnaUI();
        if (window.PRIOVEX_TACTILE) window.PRIOVEX_TACTILE.pulse("light");
      });
      modal.querySelectorAll(".vx-p-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activePillar = Number(btn.getAttribute("data-lxp")) || 0;
          renderPillar();
        });
      });
      window.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) close(); });
    }

    function openInfo(startPillar) {
      ensureModal();
      if (typeof startPillar === "number") activePillar = startPillar;
      previewSeed = createSeed();
      syncDnaUI();
      renderPillar();
      modal.classList.add("open");
      if (!rafId) rafId = requestAnimationFrame(drawPreview);
    }

    return { createSeed, createStudioVariation, render, openInfo };
  })();

  window.PRIOVEX_TACTILE = { pulse: tactilePulse, setAudio: (on) => { _tacAudioOn = !!on; return _tacAudioOn; }, isAudioOn: () => _tacAudioOn, openLegal: openLegalModal, toggleTelemetry: toggleTelemetryDrawer };
  window.addEventListener("keydown", (e) => { if (e.ctrlKey && e.shiftKey && (e.key === "T" || e.key === "t")) { e.preventDefault(); toggleTelemetryDrawer(); } });

  async function bootCore() {
    document.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a, .studio-card, .pg-card, [data-vexora-info], [data-lumavex-info]")) tactilePulse("light");
    }, { passive: true });
    document.addEventListener("click", (e) => {
      const vxTrigger = e.target.closest("[data-vexora-info]");
      if (vxTrigger && window.PRIOVEX_VEXORA) {
        e.preventDefault();
        e.stopPropagation();
        window.PRIOVEX_VEXORA.openInfo();
        return;
      }
      const lxTrigger = e.target.closest("[data-lumavex-info]");
      if (lxTrigger && window.PRIOVEX_LUMAVEX) {
        e.preventDefault();
        e.stopPropagation();
        window.PRIOVEX_LUMAVEX.openInfo();
      }
    });
    document.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && document.activeElement) {
        if (document.activeElement.hasAttribute("data-vexora-info")) {
          e.preventDefault();
          if (window.PRIOVEX_VEXORA) window.PRIOVEX_VEXORA.openInfo();
        } else if (document.activeElement.hasAttribute("data-lumavex-info")) {
          e.preventDefault();
          if (window.PRIOVEX_LUMAVEX) window.PRIOVEX_LUMAVEX.openInfo();
        }
      }
    });
    injectCoreStyles();
    hydrateBrandAssets();
    const registry = await loadRegistry();
    window.PRIOVEX_HUB = {
      version: registry.hubVersion || "0.05",
      registry, loadRegistry, toggleFullscreen,
      openTutorialFor: (appId) => {
        const found = (registry.apps || []).find((a) => a.id === appId);
        createTutorialController(found || { title: "PRIOVEX | LABS" }).open(0);
      }
    };

    const currentScript = document.querySelector("script[data-pvx-app]");
    const appId = currentScript ? currentScript.getAttribute("data-pvx-app") : null;
    if (!appId || appId === "hub" || appId.startsWith("pg-")) {
      document.dispatchEvent(new CustomEvent("priovex:ready", { detail: registry }));
      return;
    }

    const appMeta = (registry.apps || []).find((a) => a.id === appId) || { id: appId, title: document.title };
    const tutorial = createTutorialController(appMeta);
    window.PRIOVEX_HUB.openTutorial = () => tutorial.open(0);

    const slot = document.getElementById("priovexCoreSlot");
    const group = document.createElement("div");
    group.className = slot ? "pvx-core-slot-group" : "pvx-core-floating-bar";

    const guideBtn = document.createElement("button");
    guideBtn.type = "button"; guideBtn.className = "pvx-core-btn"; guideBtn.innerHTML = "? Guide";
    guideBtn.addEventListener("click", () => tutorial.open(0));
    group.appendChild(guideBtn);

    const fsBtn = document.createElement("button");
    fsBtn.type = "button"; fsBtn.className = "pvx-core-btn"; fsBtn.innerHTML = "&#x26F6; Full";
    fsBtn.addEventListener("click", () => toggleFullscreen(null));
    group.appendChild(fsBtn);

    const hubA = document.createElement("a");
    hubA.className = "pvx-core-btn"; hubA.href = HOME_HREF; hubA.innerHTML = "&larr; Labs Home";
    group.appendChild(hubA);

    if (slot) slot.appendChild(group);
    else document.body.appendChild(group);

    document.dispatchEvent(new CustomEvent("priovex:ready", { detail: registry }));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootCore);
  else bootCore();
})();
