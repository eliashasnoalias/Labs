/* PRIOVEX | LABS Core v0.14 · VEXORA™ v0.051 · LUMAVEX™ v0.051 */
(function () {
"use strict";
const CORE_VERSION = "0.14";
const ENGINE_VERSION = "0.051";
function escHtml(str) {
return String(str == null ? "" : str)
.replaceAll("&", "&amp;")
.replaceAll("<", "&lt;")
.replaceAll(">", "&gt;")
.replaceAll('"', "&quot;")
.replaceAll("'", "&#39;");
}
window.PRIOVEX_ESC = escHtml;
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
function rangeInt(min, max) { return max <= min ? min : (min + (u32() % (max - min + 1))); }
function pickIndex(len, scopeKey) {
if (!len || len <= 1) return 0;
const storeKey = scopeKey ? ("pvx_hist_" + scopeKey) : null;
let hist = [];
if (storeKey) {
try { const raw = sessionStorage.getItem(storeKey); if (raw) hist = JSON.parse(raw); if (!Array.isArray(hist)) hist = []; } catch (e) { hist = []; }
}
const maxMem = Math.min(3, Math.max(1, len - 1));
const pool = [];
for (let i = 0; i < len; i++) { if (!hist.includes(i)) pool.push(i); }
const chosen = pool.length ? pool[u32() % pool.length] : (u32() % len);
if (storeKey) {
hist.push(chosen); while (hist.length > maxMem) hist.shift();
try { sessionStorage.setItem(storeKey, JSON.stringify(hist)); } catch (e) {}
}
return chosen;
}
function pickItem(arr, scopeKey) { return (Array.isArray(arr) && arr.length) ? arr[pickIndex(arr.length, scopeKey)] : null; }
return { u32, float01, rangeInt, pickIndex, pickItem };
})();
window.PRIOVEX_TOUCH = (function () {
function getPoint(e) {
let cx = e.clientX, cy = e.clientY;
try {
if (typeof e.getCoalescedEvents === "function") {
const evs = e.getCoalescedEvents();
if (evs && evs.length) {
const last = evs[evs.length - 1];
cx = last.clientX; cy = last.clientY;
}
}
if (e.pointerType === "touch" && typeof e.getPredictedEvents === "function") {
const preds = e.getPredictedEvents();
if (preds && preds.length) {
const p0 = preds[0];
const dx = p0.clientX - cx, dy = p0.clientY - cy;
if (dx * dx + dy * dy < 1600) {
cx += dx * 0.32;
cy += dy * 0.32;
}
}
}
} catch (err) {}
return { clientX: cx, clientY: cy };
}
return { getPoint };
})();
window.PRIOVEX_SHARE = (function () {
const ORIGIN = "https://labs.priovex.app";
let modal = null, toastEl = null, toastTimer = null;
function quickToast(msg) {
if (!toastEl) {
toastEl = document.createElement("div");
toastEl.style.cssText = "position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:100020;background:rgba(8,14,26,0.96);border:1px solid #38bdf8;color:#fff;padding:7px 16px;border-radius:999px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;font-size:12px;font-weight:700;pointer-events:none;opacity:0;transition:opacity 0.18s ease;";
document.body.appendChild(toastEl);
}
toastEl.textContent = msg;
toastEl.style.opacity = "1";
clearTimeout(toastTimer);
toastTimer = setTimeout(() => { toastEl.style.opacity = "0"; }, 2200);
}
function copyText(str) {
if (navigator.clipboard && navigator.clipboard.writeText) {
return navigator.clipboard.writeText(str).then(() => true).catch(() => fallbackCopy(str));
}
return Promise.resolve(fallbackCopy(str));
}
function fallbackCopy(str) {
try {
const ta = document.createElement("textarea");
ta.value = str; ta.setAttribute("readonly", "");
ta.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
document.body.appendChild(ta); ta.select();
const ok = document.execCommand("copy");
document.body.removeChild(ta);
return ok;
} catch (e) { return false; }
}
function resolvePayload(opts) {
const o = opts || {};
const all = (FALLBACK_REGISTRY.apps || []).concat(FALLBACK_REGISTRY.games || []);
const cs = document.querySelector("script[data-pvx-app]");
const pageAppId = cs ? cs.getAttribute("data-pvx-app") : null;
const targetId = o.id || pageAppId || "";
const meta = all.find((x) => x.id === targetId || ("pg-" + x.id) === targetId);
const file = o.file || (meta ? meta.file : ((window.location.pathname || "").split("/").pop() || "index.html"));
const cleanFile = file === "index.html" ? "" : (file.startsWith("./") ? file.slice(2) : file);
const lang = window.PRIOVEX_I18N ? window.PRIOVEX_I18N.getLang() : "en";
const url = ORIGIN + "/" + cleanFile + (lang && lang !== "en" ? ("?lang=" + encodeURIComponent(lang)) : "");
const title = o.title || (meta ? meta.title : (document.title.split("—")[0].split("|")[0].trim() || "PRIOVEX | LABS"));
let text = o.text;
if (!text) {
const scoreNum = Number(o.score) || (meta && meta.category && /game/i.test(meta.category) && window.PRIOVEX_SCORES ? window.PRIOVEX_SCORES.getBest(meta.id) : 0);
if (scoreNum > 0) {
text = `Scored ${Math.round(scoreNum).toLocaleString()}${o.level ? (" (LVL " + o.level + ")") : ""} in ${title} on PRIOVEX | LABS — try to beat it!`;
} else {
text = `Check out ${title} on PRIOVEX | LABS — interactive 3D audio-visual studios & tactile games.`;
}
}
return { title: `${title} · PRIOVEX | LABS`, shortTitle: title, text, url };
}
function openShareModal(payload) {
if (!modal) {
modal = document.createElement("div");
modal.id = "pvxShareBackdrop";
modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
modal.style.cssText = "position:fixed;inset:0;z-index:100010;background:rgba(2,6,14,0.84);display:none;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;";
modal.innerHTML = `
<div class="vx-card" style="width:min(430px,100%);border-color:rgba(56,189,248,0.48);">
<div style="padding:14px 16px;border-bottom:1px solid rgba(56,189,248,0.22);display:flex;align-items:center;justify-content:space-between;gap:10px;">
<div>
<div style="font-family:ui-monospace,monospace;font-size:9.5px;color:#38bdf8;font-weight:800;letter-spacing:0.12em;">SHARE PRIOVEX | LABS</div>
<strong id="pvxShTitle" style="font-size:16px;color:#fff;">Share</strong>
</div>
<button type="button" class="vx-close" id="pvxShClose">&#10005; Close</button>
</div>
<div class="vx-body" style="gap:10px;">
<p id="pvxShText" style="margin:0;font-size:12.5px;color:#cbd5e1;line-height:1.48;"></p>
<div style="display:flex;gap:6px;align-items:center;">
<input id="pvxShUrl" type="text" readonly style="flex:1;padding:8px 10px;border-radius:10px;border:1px solid rgba(56,189,248,0.34);background:#050811;color:#7dd3fc;font-family:ui-monospace,monospace;font-size:11px;" />
<button type="button" id="pvxShCopy" style="height:34px;padding:0 14px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#0ea5e9);color:#04101d;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;">Copy Link</button>
</div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;">
<a id="pvxShX" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;height:38px;border-radius:10px;background:#000;border:1px solid rgba(255,255,255,0.24);color:#fff;text-decoration:none;font-size:12px;font-weight:700;">Post on X</a>
<a id="pvxShWa" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;height:38px;border-radius:10px;background:rgba(37,211,102,0.16);border:1px solid rgba(37,211,102,0.48);color:#86efac;text-decoration:none;font-size:12px;font-weight:700;">WhatsApp</a>
<a id="pvxShLine" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;justify-content:center;gap:5px;height:38px;border-radius:10px;background:rgba(6,199,85,0.16);border:1px solid rgba(6,199,85,0.48);color:#6ee7b7;text-decoration:none;font-size:12px;font-weight:700;">LINE</a>
</div>
</div>
</div>`;
document.body.appendChild(modal);
const close = () => { modal.style.display = "none"; };
modal.querySelector("#pvxShClose").addEventListener("click", close);
modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
window.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.style.display === "flex") close(); });
}
modal.querySelector("#pvxShTitle").textContent = payload.shortTitle;
modal.querySelector("#pvxShText").textContent = payload.text;
const urlInp = modal.querySelector("#pvxShUrl");
urlInp.value = payload.url;
const copyBtn = modal.querySelector("#pvxShCopy");
copyBtn.textContent = "Copy Link";
copyBtn.onclick = () => {
copyText(payload.url).then(() => {
copyBtn.textContent = "✓ Copied!";
window.PRIOVEX_HAPTICS.trigger("tap");
quickToast("Link copied to clipboard!");
setTimeout(() => { copyBtn.textContent = "Copy Link"; }, 1800);
});
};
const encText = encodeURIComponent(payload.text + " " + payload.url);
modal.querySelector("#pvxShX").href = `https://x.com/intent/tweet?text=${encodeURIComponent(payload.text)}&url=${encodeURIComponent(payload.url)}&via=priovexofficial`;
modal.querySelector("#pvxShWa").href = `https://wa.me/?text=${encText}`;
modal.querySelector("#pvxShLine").href = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(payload.url)}`;
modal.style.display = "flex";
}
async function share(opts) {
window.PRIOVEX_HAPTICS.trigger("tap");
const payload = resolvePayload(opts);
if (navigator && typeof navigator.share === "function") {
try {
await navigator.share({ title: payload.title, text: payload.text, url: payload.url });
return true;
} catch (err) {
if (err && err.name === "AbortError") return false;
}
}
openShareModal(payload);
return true;
}
return { share, openShareModal, resolvePayload };
})();
window.PRIOVEX_PHYSICS = {
clampDt: (dt) => Math.max(0.001, Math.min(0.033, dt || 0.016)),
stepSpring(cur, target, vel, stiffness, damping, dt) {
const d = Math.min(0.033, dt || 0.016);
const acc = (target - cur) * stiffness - vel * damping;
const nVel = vel + acc * d;
return { val: cur + nVel * d, vel: nVel };
},
expLerp: (a, b, rate, dt) => b + (a - b) * Math.exp(-rate * Math.min(0.05, dt || 0.016))
};
const FALLBACK_REGISTRY = {"hubVersion": "0.14", "brand": {"name": "PRIOVEX | LABS", "url": "./index.html", "canonicalOrigin": "https://labs.priovex.app", "socialHandle": "@priovexofficial", "socialUrl": "https://x.com/priovexofficial", "tagline": "Touch · Sound · Visuals · Games"}, "engine": {"name": "VEXORA™", "version": "0.051", "fullName": "PRIOVEX VEXORA™ Audio Engine v0.051", "tagline": "Studio-Quality 12-Mode · 10-Rhythm · Natural Vocal Synthesis & Safe-Pitch Audio Engine"}, "visualEngine": {"name": "LUMAVEX™", "version": "0.051", "fullName": "PRIOVEX LUMAVEX™ Visual Engine v0.051", "tagline": "12-World · 10-Geometry · Fixed-Step Physics & Starry Dust 60fps Visual Engine"}, "ecosystem": [{"id": "quant-intel", "division": "QUANT & INTELLIGENCE", "label": "PRIOVEX Markets & Global Intelligence", "shortLabel": "Markets & Intel Terminal", "url": "https://markets.priovex.app", "description": "Live equity & options screening, technical charts, GDELT conflict radar, and real-time market intelligence."}], "apps": [{"id": "mushroom-kingdom", "num": "N1", "title": "MUSHROOM KINGDOM", "subtitle": "Mushroom Jazz & Chicago House · Interactive 3D World", "category": "New Release · Studio", "isNew": true, "baseHeat": 94, "file": "mushroom-kingdom.html", "visualTheme": "mushroom", "standalone": true, "badge": "New Release · Jazz & House", "bpm": "96–125 BPM", "accent": "#00f5d4", "accentSecondary": "#f59e0b", "description": "Interactive 3D Mushroom World blending warm Mushroom Jazz & Chicago Jackin' House with tappable mushrooms, ? blocks, Trip Mode, soulful vocal ad-libs, and 3D spatial radar.", "tags": ["New Release", "Jazz Vocals", "Trip Mode", "3D World"], "tutorial": [{"title": "Tap Mushrooms & ? Blocks", "body": "Tap or swipe glowing mushrooms and golden ? blocks directly on the stage to trigger warm woody chimes, spore bursts, and Starman surges."}, {"title": "Morph Groove & Vocals", "body": "Open Studio to morph between Mushroom Jazz and Chicago House, toggle natural jazz vocals, or hit Shuffle to randomize rhythm, key, and world harmony."}]}, {"id": "guofeng-portal", "num": "N2", "title": "GUOFENG PORTAL", "subtitle": "国风声景 · 15-String Guzheng & Ink-Wash Sanctuary", "category": "New Release · Studio", "isNew": true, "baseHeat": 92, "file": "guofeng-portal.html", "visualTheme": "guofeng", "standalone": true, "badge": "New Release · 国风声景", "bpm": "64–112 BPM", "accent": "#e5b96f", "accentSecondary": "#4fd1a5", "description": "Chinese acoustic-visual sanctuary featuring a playable 15-string Guzheng ribbon, Guqin, Dizi, Erhu, ethereal silk falsetto vocals, 6 ink-wash 3D worlds, and 6-stage evolving Song Arcs.", "tags": ["New Release", "15-String Guzheng", "Silk Vocals", "6 Sanctuaries"], "tutorial": [{"title": "Play the 15-String Guzheng", "body": "Swipe or tap across the bottom 15-string ribbon (or press A–; and Z–B) to strum warm pentatonic phrases with live shockwaves."}, {"title": "Explore 6 Sanctuaries & Vocals", "body": "Switch between Shan Shui, Lotus Mandala, Dragon Silk, Bianzhong, Pagoda, and Taiji worlds, toggle silk vocals, and hit Shuffle for instant new compositions."}]}, {"id": "siam-voltage", "num": "N3", "title": "SIAM VOLTAGE", "subtitle": "7-11 Lot · Beach Road · 3D Palms · Isaan Phin & Mor Lam", "category": "New Release · Studio", "isNew": true, "baseHeat": 95, "file": "siam-voltage.html", "visualTheme": "siam", "standalone": true, "badge": "New Release · Thai Street", "bpm": "116–154 BPM", "accent": "#ffb800", "accentSecondary": "#00f0ff", "description": "Midnight Thai street sound-system studio: cruise Beach Road and 7-11 parking lots flanked by 3D swaying palms, shred a 12-fret Isaan Phin, fire 7-11 door chimes & Songkran splashes, with Mor Lam vocal chants.", "tags": ["New Release", "7-11 & Beach Road", "Mor Lam Vocals", "12-Fret Phin"], "tutorial": [{"title": "Switch Thai Night Scenes", "body": "Jump between 7-11 Parking Lot, Beach Road Palm Cruise, Rot Hae Wall, Kranok Vortex, and Cyber Truck — tap the 7-11 Chime or Songkran Splash pads live."}, {"title": "Play Isaan Phin & Mor Lam Vocals", "body": "Swipe the 12-fret Phin strip or tap the stage to play melodies, switch Sai Yor / Sam Cha / Mor Lam Sing grooves, and toggle natural Mor Lam vocal chants."}]}, {"id": "priophonk", "num": "N4", "title": "PRIOPHONK", "subtitle": "10 Phonk Variants · Vocal Chop Sequencer · Warm 808s", "category": "New Release · Studio", "isNew": true, "baseHeat": 93, "file": "priophonk.html", "visualTheme": "phonk", "standalone": true, "badge": "New Release · 10 Variants", "bpm": "72–158 BPM", "accent": "#ff2a85", "accentSecondary": "#00f0ff", "description": "10-variant 3D binaural Phonk studio featuring warm bronze TR-808 cowbells, split-band unclipped 808s, a 16-step Loopable Vocal Chop Sequencer, 8 playable pads, Chopped & Screwed FX, and Phonk Radar.", "tags": ["New Release", "10 Phonk Styles", "Vocal Sequencer", "Warm 808s"], "tutorial": [{"title": "10 Phonk Styles & Warm Cowbells", "body": "Switch across OG Memphis, Drift, Rare, Wave, Cosmic, Phonk House, Brazilian, Dirt, G-Phonk, and Jungle — tap keys A–K for warm bronze cowbell melodies."}, {"title": "Loopable Vocal Chop Deck", "body": "Open Vocal Deck to program the 16-step chop sequencer, play 8 formant vocal pads (keys Z–,), switch 6 vocal chains, or hit Shuffle for instant beats."}]}, {"id": "velvet-voltage", "num": "01", "title": "VELVET VOLTAGE", "subtitle": "Generative Organic Sanctuary · 8 Classic Worlds & Soul Vocals", "category": "Flagship Studio", "isNew": false, "baseHeat": 91, "file": "velvet-voltage.html", "visualTheme": "velvet", "standalone": true, "badge": "Flagship · 8 Art Worlds", "bpm": "84–138 BPM", "accent": "#e8b86d", "accentSecondary": "#58c9ec", "description": "Every launch composes a fresh musical progression and algorithmic art world alongside 8 classic gallery installations, warm soulful vocal harmonies, 3-tab dock, and Dual A+V / 24-bit WAV recording.", "tags": ["Soul Vocals", "8 Art Worlds", "Touch Stage", "Dual A+V + WAV"], "tutorial": [{"title": "Shuffle Sound & Visuals Anytime", "body": "Tap Shuffle to roll a fresh musical mode, tempo, and visual world on the spot."}, {"title": "Touch & Play + Soul Vocals", "body": "Glide across the canvas to play harmonics and toggle warm soulful vocal harmonies from the top bar."}]}, {"id": "sunken-nave", "num": "02", "title": "THE SUNKEN NAVE", "subtitle": "Submerged Gothic Cathedral · Octobass & Cathedral Choir", "category": "Flagship Studio", "isNew": false, "baseHeat": 87, "file": "sunken-nave.html", "visualTheme": "cathedral", "standalone": true, "badge": "Flagship · Cathedral 3D", "bpm": "118–132 BPM", "accent": "#22d3ee", "accentSecondary": "#818cf8", "description": "3D submerged gothic cathedral with 10 spatial stems, resonant cathedral choir vocals, distortion-free Hydro Pressure filtering with Hold/Latch ON, 120 Hz mono sub, and Universal Rec Studio.", "tags": ["Cathedral Choir", "Hydro-Organ", "Latched XY", "10 Stems"], "tutorial": [{"title": "3D Cathedral Depth", "body": "Tap PLAY to awaken the submerged cathedral and drag the canvas to steer through flooded arches."}, {"title": "Choir Vocals & Latched XY", "body": "Toggle resonant Cathedral Choir vocals in the top bar and sculpt Hydro Pressure on the latched XY pad."}]}, {"id": "night-current", "num": "03", "title": "NIGHT CURRENT", "subtitle": "Nocturnal Doppler Highway · Liquid DnB & Airy Vocals", "category": "Flagship Studio", "isNew": false, "baseHeat": 89, "file": "night-current.html", "visualTheme": "highway", "standalone": true, "badge": "Flagship · Liquid DnB", "bpm": "134–174 BPM", "accent": "#22e6ff", "accentSecondary": "#ff922b", "description": "3D wet-asphalt highway studio with 10-stem spatial mixer, 4 DnB / UKG / Breakbeat kits, airy liquid vocal chops, Latched Touch XY Doppler velocity, and Universal Rec Studio.", "tags": ["Liquid Vocals", "Doppler 3D", "DnB & UKG", "60fps Rec"], "tutorial": [{"title": "Nocturnal Doppler Velocity", "body": "Tap PLAY to ignite the highway engine across Liquid DnB, Deep Roller, UKG, and Breakbeat."}, {"title": "Liquid Vocals & Touch XY", "body": "Toggle airy Liquid vocal chops in the top bar and steer camera yaw/pitch directly on the stage."}]}, {"id": "inside-the-spruce", "num": "04", "title": "INSIDE THE SPRUCE", "subtitle": "3D Acoustic Soundbox · 4 Wood Chambers & Chamber Vocals", "category": "Flagship Studio", "isNew": false, "baseHeat": 86, "file": "spruce.html", "visualTheme": "spruce", "standalone": true, "badge": "Flagship · Acoustic 3D", "bpm": "96–126 BPM", "accent": "#f5a642", "accentSecondary": "#49b6a8", "description": "Step inside a resonant amber acoustic soundbox. Swipe across 4 glowing strings, switch 4 stereo wood convolver rooms, layer intimate chamber vocal hums, and record Dual A+V or 24-bit WAV.", "tags": ["Chamber Vocals", "Touch Strings", "4 Wood Rooms", "Rec Studio"], "tutorial": [{"title": "Step Inside the Soundbox", "body": "Swipe directly across the 4 illuminated strings on the canvas to play warm acoustic harmonics."}, {"title": "Wood Chambers & Vocals", "body": "Toggle intimate chamber vocal hums and switch between 4 procedural stereo wood rooms."}]}], "games": [{"id": "aether", "num": "G1", "title": "AETHER", "subtitle": "3D Hyperspace Tunnel Flight · Multi-Level · Turbo Starry Dust", "category": "3D Flight Game", "isNew": false, "baseHeat": 96, "file": "game-aether.html", "visualTheme": "aether", "standalone": true, "badge": "Multi-Level · Turbo Dust", "bpm": "Adaptive", "accent": "#22d3ee", "accentSecondary": "#a855f7", "description": "Pilot a 3D Delta Craft through 8+ evolving cosmic warp sectors with fixed-step spring physics, hyperspace Starry Dust in Turbo Mode, instant Pause, Shuffle soundtracks, and Sitewide High Scoring.", "tags": ["Multi-Level", "Turbo Dust", "Instant Pause", "High Scores"], "tutorial": [{"title": "Smooth 3D Flight & Pause", "body": "Drag anywhere (or WASD / Arrows) to bank your Delta Craft. Press P or tap Pause anytime for instant freeze and clean audio mute."}, {"title": "Turbo Starry Dust & Phase Drop", "body": "Hold TURBO (or Shift) to ignite Starry Dust and earn 2x points. Tap Drop (Space / double-tap) at 100% to shatter barriers."}]}, {"id": "nullspace", "num": "G2", "title": "NULLSPACE", "subtitle": "3D Vector Void & Gravity-Slingshot Survival", "category": "Void Strategy Game", "isNew": false, "baseHeat": 90, "file": "game-nullspace.html", "visualTheme": "nullspace", "standalone": true, "badge": "Gravity Physics · Multi-Wave", "bpm": "Adaptive", "accent": "#a855f7", "accentSecondary": "#38bdf8", "description": "Place gravitational Singularity Wells inside a living vector void to bend Void Pulses into golden Harmonic Anchors, detonate Collapse Waves, pause instantaneously, and climb the Sitewide Leaderboard.", "tags": ["Gravity Physics", "Instant Pause", "Multi-Wave", "High Scores"], "tutorial": [{"title": "Bend Gravity in the Void", "body": "Hold and drag anywhere to open a Singularity Well that curves Void Pulses away from your Core into golden anchors."}, {"title": "Collapse Waves & Instant Pause", "body": "Fire Collapse (Space) at 100% energy to clear the void. Tap Pause or press P anytime."}]}, {"id": "pulse-drift", "num": "G3", "title": "PULSE DRIFT", "subtitle": "Tactile Harmonic Reflex Arcade · Overdrive Starry Dust", "category": "Reflex Arcade Game", "isNew": false, "baseHeat": 88, "file": "game-pulse-drift.html", "visualTheme": "pulsedrift", "standalone": true, "badge": "Reflex Arcade · Overdrive", "bpm": "Adaptive", "accent": "#38bdf8", "accentSecondary": "#f5a642", "description": "Guide your Resonance Core with silky spring-damper touch physics to chain harmonic orbs, enter Starry Dust Overdrive, weave past Fracture Shards, fire Phase Bursts, and set Sitewide records.", "tags": ["Spring Physics", "Instant Pause", "Overdrive Dust", "High Scores"], "tutorial": [{"title": "Fluid Spring Steering", "body": "Drag anywhere (or WASD / Arrows) to glide smoothly, stack orb combos up to x12, and enter Starry Dust Overdrive."}, {"title": "Phase Bursts & Pause", "body": "Fire Phase Burst (Space / double-tap) at 100% charge to shatter all shards. Tap Pause or press P anytime."}]}]};
const PATHNAME = window.location.pathname || "";
const IS_GAME_FLAT = /\/game-[a-z0-9-]+\.html$/i.test(PATHNAME) || /pulse-drift\.html$/i.test(PATHNAME);
const IS_PG_FLAT = /\/pg-[a-z0-9-]+\.html$/i.test(PATHNAME);
const BASE = ".";
const LOGO_WIDE_SRC = BASE + "/priovex-logo-wide.webp";
const LOGO_ICON_SRC = BASE + "/priovex-icon.webp";
const FAVICON_SRC = BASE + "/favicon.png";
const HOME_HREF = BASE + "/index.html";
const EXIT_HREF = IS_GAME_FLAT ? (BASE + "/games.html") : (IS_PG_FLAT ? (BASE + "/playground.html") : (BASE + "/index.html"));
let _wideLogoImg = null;
function getWideLogoImg() { if (!_wideLogoImg) { _wideLogoImg = new Image(); _wideLogoImg.decoding = "async"; _wideLogoImg.src = LOGO_WIDE_SRC; } return _wideLogoImg; }
window.PRIOVEX_HAPTICS = (function () {
const KEY = "pvx_haptics_v1";
let enabled = true;
try { const s = localStorage.getItem(KEY); if (s === "0") enabled = false; } catch (e) {}
const PATTERNS = {
light: 7, tap: 7, pluck: 10, heavy: 16,
combo: [9, 20, 12], burst: [14, 18, 26], hit: [26, 26, 18], pause: 11, shuffle: [8, 16, 10]
};
function syncButtons() {
document.querySelectorAll("[data-pvx-haptics]").forEach((btn) => {
btn.setAttribute("aria-pressed", String(enabled));
btn.classList.toggle("on", enabled);
const compact = btn.hasAttribute("data-compact");
btn.textContent = compact ? (enabled ? "📳 ON" : "📳 OFF") : (enabled ? "📳 Haptics: ON" : "📳 Haptics: OFF");
});
}
function setEnabled(on) {
enabled = !!on;
try { localStorage.setItem(KEY, enabled ? "1" : "0"); } catch (e) {}
syncButtons();
if (enabled) trigger("tap");
return enabled;
}
function trigger(kind) {
if (!enabled) return;
try {
if (navigator && typeof navigator.vibrate === "function") {
navigator.vibrate(PATTERNS[kind] || 8);
}
} catch (e) {}
}
return { isEnabled: () => enabled, setEnabled, toggle: () => setEnabled(!enabled), trigger, syncButtons };
})();
window.PRIOVEX_RANK = (function () {
const KEY = "pvx_heat_v1";
function loadHeat() {
try { const d = JSON.parse(localStorage.getItem(KEY) || "{}"); return (d && typeof d === "object") ? d : {}; } catch (e) { return {}; }
}
function saveHeat(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
function recordActivity(appId, weight) {
if (!appId || appId === "hub") return;
const d = loadHeat();
if (!d[appId]) d[appId] = { hits: 0, last: 0 };
d[appId].hits = Math.min(500, (d[appId].hits || 0) + (weight || 1));
d[appId].last = Date.now();
saveHeat(d);
}
function getHeat(item) {
const id = typeof item === "string" ? item : item.id;
const base = (typeof item === "object" && Number(item.baseHeat)) ? Number(item.baseHeat) : 84;
const d = loadHeat()[id] || { hits: 0, last: 0 };
const recencyBonus = d.last && (Date.now() - d.last < 86400000) ? 5 : 0;
const userBoost = Math.min(18, Math.round(Math.log2(1 + (d.hits || 0)) * 3.8));
const slot = Math.floor(Date.now() / (1000 * 60 * 120));
let hash = 0;
for (let i = 0; i < id.length; i++) hash = ((hash << 5) - hash + id.charCodeAt(i)) | 0;
const wave = Math.round(Math.sin(slot * 0.85 + Math.abs(hash % 17)) * 4.5);
return Math.max(60, Math.min(99, base + userBoost + recencyBonus + wave));
}
function sortByHeat(list) {
if (!Array.isArray(list)) return [];
return list.slice().map((it) => ({ ...it, _heat: getHeat(it) })).sort((a, b) => b._heat - a._heat);
}
return { recordActivity, getHeat, sortByHeat };
})();
window.PRIOVEX_SCORES = (function () {
const STORE_KEY = "pvx_sitewide_scores_v1";
const LEGACY_KEYS = { aether: "pvx_aether_v1", nullspace: "pvx_nullspace_v1", "pulse-drift": "pvx_pulse_drift_v1" };
function loadStore() {
let data = { player: "PILOT", games: {} };
try {
const parsed = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
if (parsed && typeof parsed === "object") {
data.player = String(parsed.player || "PILOT").slice(0, 14).toUpperCase();
data.games = (parsed.games && typeof parsed.games === "object") ? parsed.games : {};
}
} catch (e) {}
Object.keys(LEGACY_KEYS).forEach((gid) => {
try {
const old = JSON.parse(localStorage.getItem(LEGACY_KEYS[gid]) || "null");
if (old && Number(old.bestScore) > 0 && (!data.games[gid] || !data.games[gid].best)) {
const sc = Math.round(Number(old.bestScore));
data.games[gid] = { best: sc, runs: [{ score: sc, level: Number(old.bestWave) || 1, combo: Number(old.bestCombo) || 1, player: data.player, ts: Date.now() }] };
}
} catch (e) {}
});
return data;
}
function saveStore(d) { try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch (e) {} }
function getPlayer() { return loadStore().player || "PILOT"; }
function setPlayer(name) {
const clean = String(name || "PILOT").replace(/[^A-Za-z0-9_\- ]/g, "").trim().slice(0, 14).toUpperCase() || "PILOT";
const d = loadStore(); d.player = clean; saveStore(d); return clean;
}
function getBest(gameId) { const d = loadStore(); return (d.games[gameId] && Number(d.games[gameId].best)) || 0; }
function getSitewideTotal() { const d = loadStore(); return Object.keys(d.games).reduce((acc, k) => acc + (Number(d.games[k].best) || 0), 0); }
function submit(gameId, score, meta) {
const sc = Math.max(0, Math.round(Number(score) || 0));
if (!gameId || sc <= 0) return { isNewBest: false, best: getBest(gameId), rank: 0 };
const d = loadStore();
if (!d.games[gameId]) d.games[gameId] = { best: 0, runs: [] };
const entry = d.games[gameId];
const isNewBest = sc > (Number(entry.best) || 0);
if (isNewBest) entry.best = sc;
const run = { score: sc, level: Math.max(1, Math.round(Number(meta && meta.level) || 1)), combo: Math.max(1, Math.round(Number(meta && meta.combo) || 1)), player: d.player || "PILOT", ts: Date.now() };
entry.runs = Array.isArray(entry.runs) ? entry.runs : [];
entry.runs.push(run);
entry.runs.sort((a, b) => b.score - a.score);
if (entry.runs.length > 10) entry.runs = entry.runs.slice(0, 10);
saveStore(d);
if (LEGACY_KEYS[gameId]) { try { localStorage.setItem(LEGACY_KEYS[gameId], JSON.stringify({ bestScore: entry.best })); } catch (e) {} }
window.PRIOVEX_RANK.recordActivity(gameId, 3);
const rank = entry.runs.findIndex((r) => r.ts === run.ts) + 1;
document.dispatchEvent(new CustomEvent("priovex:score", { detail: { gameId, score: sc, best: entry.best, isNewBest, rank, sitewideTotal: getSitewideTotal() } }));
return { isNewBest, best: entry.best, rank, sitewideTotal: getSitewideTotal() };
}
let modal = null, activeTab = "heat";
function renderModalBody() {
if (!modal) return;
const d = loadStore(), total = getSitewideTotal();
const catalogGames = (FALLBACK_REGISTRY.games || []).map((g) => ({ id: g.id, title: g.title, file: g.file }));
Object.keys(d.games).forEach((gid) => { if (!catalogGames.some((c) => c.id === gid)) catalogGames.push({ id: gid, title: gid.toUpperCase(), file: "games.html" }); });
modal.querySelector("#pvxScTotal").textContent = total.toLocaleString();
const pInp = modal.querySelector("#pvxScPlayer");
if (pInp && document.activeElement !== pInp) pInp.value = d.player || "PILOT";
const tabsEl = modal.querySelector("#pvxScTabs");
tabsEl.innerHTML =
`<button type="button" class="vx-p-btn${activeTab === "heat" ? " active" : ""}" data-sct="heat">&#128293; Heat Rankings</button>` +
`<button type="button" class="vx-p-btn${activeTab === "all" ? " active" : ""}" data-sct="all">&#127942; All High Scores</button>` +
catalogGames.map((g) => `<button type="button" class="vx-p-btn${activeTab === g.id ? " active" : ""}" data-sct="${escHtml(g.id)}">${escHtml(g.title)}</button>`).join("");
tabsEl.querySelectorAll("button").forEach((b) => { b.addEventListener("click", () => { activeTab = b.getAttribute("data-sct"); renderModalBody(); }); });
const listEl = modal.querySelector("#pvxScList");
if (activeTab === "heat") {
const allItems = window.PRIOVEX_RANK.sortByHeat((FALLBACK_REGISTRY.apps || []).concat(FALLBACK_REGISTRY.games || []));
listEl.innerHTML = allItems.slice(0, 12).map((it, i) => `
<a href="./${escHtml(it.file)}" style="text-decoration:none;display:grid;grid-template-columns:28px 1.4fr 0.9fr auto;align-items:center;gap:8px;padding:7px 10px;border-radius:10px;background:${i===0?"rgba(245,166,66,0.14)":"rgba(255,255,255,0.035)"};border:1px solid ${i===0?"rgba(245,166,66,0.45)":"rgba(255,255,255,0.07)"};font-family:ui-monospace,monospace;font-size:11px;">
<strong style="color:${i===0?"#f5a642":(i<3?"#38bdf8":"#64748b")};">#${i + 1}</strong>
<span style="color:#fff;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(it.title)}</span>
<span style="color:#94a3b8;font-size:9.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(it.category)}</span>
<strong style="color:#fb923c;text-align:right;">&#128293; ${it._heat}</strong>
</a>`).join("");
return;
}
let rows = [];
if (activeTab === "all") {
catalogGames.forEach((g) => { ((d.games[g.id] && d.games[g.id].runs) || []).forEach((r) => rows.push({ ...r, gameTitle: g.title })); });
rows.sort((a, b) => b.score - a.score); rows = rows.slice(0, 12);
} else {
const gObj = catalogGames.find((c) => c.id === activeTab);
rows = ((d.games[activeTab] && d.games[activeTab].runs) || []).map((r) => ({ ...r, gameTitle: gObj ? gObj.title : activeTab.toUpperCase() }));
}
if (!rows.length) {
listEl.innerHTML = `<div style="padding:20px;text-align:center;color:#94a3b8;font-size:12.5px;">No runs recorded yet. Launch any PRIOVEX game to post the first sitewide record!</div>`;
return;
}
listEl.innerHTML = rows.map((r, i) => `
<div style="display:grid;grid-template-columns:28px 1.3fr 0.8fr auto;align-items:center;gap:8px;padding:7px 10px;border-radius:10px;background:${i===0?"rgba(245,166,66,0.14)":"rgba(255,255,255,0.035)"};border:1px solid ${i===0?"rgba(245,166,66,0.45)":"rgba(255,255,255,0.07)"};font-family:ui-monospace,monospace;font-size:11px;">
<strong style="color:${i===0?"#f5a642":(i===1?"#e2e8f0":(i===2?"#fb923c":"#64748b"))};">#${i + 1}</strong>
<span style="color:#fff;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(r.player)} <small style="color:#7dd3fc;">${escHtml(r.gameTitle)}</small></span>
<span style="color:#c084fc;">LVL ${r.level || 1} &middot; x${r.combo || 1}</span>
<strong style="color:#34d399;text-align:right;font-size:12.5px;">${Number(r.score).toLocaleString()}</strong>
</div>`).join("");
}
function openLeaderboard(tab) {
activeTab = tab || "heat";
if (!modal) {
modal = document.createElement("div"); modal.id = "pvxScoresBackdrop"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
modal.style.cssText = "position:fixed;inset:0;z-index:100007;background:rgba(2,6,14,0.86);display:none;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;";
modal.innerHTML = `
<div class="vx-card" style="border-color:rgba(245,166,66,0.48);">
<div style="padding:14px 18px;background:linear-gradient(135deg,rgba(245,166,66,0.16),rgba(56,189,248,0.10));border-bottom:1px solid rgba(245,166,66,0.26);display:flex;align-items:center;justify-content:space-between;gap:10px;">
<div>
<div style="font-family:ui-monospace,monospace;font-size:10px;color:#f5a642;font-weight:800;letter-spacing:0.12em;">SITEWIDE HEAT INDEX &amp; LEADERBOARD</div>
<strong style="font-size:18px;letter-spacing:0.06em;">&#127942; PRIOVEX RANKINGS</strong>
</div>
<button type="button" class="vx-close" id="pvxScClose">✕ Close</button>
</div>
<div class="vx-body">
<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,0.035);border:1px solid rgba(255,255,255,0.08);">
<div>
<span style="display:block;font-size:10px;color:#94a3b8;font-family:ui-monospace,monospace;">COMBINED ARCADE SCORE</span>
<strong id="pvxScTotal" style="font-family:ui-monospace,monospace;font-size:20px;color:#f5a642;">0</strong>
</div>
<div style="display:flex;align-items:center;gap:6px;">
<label for="pvxScPlayer" style="font-size:10.5px;color:#94a3b8;">TAG:</label>
<input id="pvxScPlayer" type="text" maxlength="14" style="width:110px;padding:5px 8px;border-radius:8px;border:1px solid rgba(56,189,248,0.4);background:#050811;color:#fff;font-family:ui-monospace,monospace;font-size:11.5px;font-weight:800;text-transform:uppercase;" />
</div>
</div>
<div class="vx-pillars-bar" id="pvxScTabs"></div>
<div id="pvxScList" style="display:flex;flex-direction:column;gap:6px;max-height:270px;overflow-y:auto;"></div>
<div class="vx-foot-actions">
<a href="./games.html" class="vx-launch-btn" style="background:linear-gradient(135deg,#f5a642,#38bdf8);color:#04101d;">Enter Games Arcade &rarr;</a>
<a href="./apps.html" class="vx-roll-btn">Full Directory &rarr;</a>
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
return { submit, getBest, getSitewideTotal, getPlayer, setPlayer, openLeaderboard };
})();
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
en: { nav_home:"Home", nav_new:"New Releases", nav_studios:"Studios", nav_games:"Games", nav_pg:"Playground", nav_all:"All Apps", nav_ranks:"Rankings", btn_full:"Full", btn_exit:"Exit", btn_share:"Share", btn_guide:"Guide", btn_audio_on:"Audio: ON", btn_audio_off:"Audio: OFF", btn_play:"Play", btn_pause:"Pause", btn_resume:"Resume", btn_shuffle:"Shuffle", btn_vocals_on:"Vocals: ON", btn_vocals_off:"Vocals: OFF", btn_rec:"Rec", hp_note:"Best with headphones", sec_new:"New Releases", sec_studios:"Flagship Studios", sec_games:"Games Arcade", sec_pg:"Sound Playground", lbl_score:"SCORE", lbl_combo:"COMBO", lbl_best:"BEST", lbl_wave:"WAVE", lbl_level:"LVL", lbl_privacy:"Privacy", lbl_legal:"Legal & IP", btn_start:"Start" },
th: { nav_home:"หน้าหลัก", nav_new:"ออกใหม่", nav_studios:"สตูดิโอ", nav_games:"เกม", nav_pg:"เพลย์กราวด์", nav_all:"ทั้งหมด", nav_ranks:"อันดับ", btn_full:"เต็มจอ", btn_exit:"ออก", btn_share:"แชร์", btn_guide:"คู่มือ", btn_audio_on:"เสียง: เปิด", btn_audio_off:"เสียง: ปิด", btn_play:"เล่น", btn_pause:"พัก", btn_resume:"เล่นต่อ", btn_shuffle:"สุ่มเสียง", btn_vocals_on:"เสียงร้อง: เปิด", btn_vocals_off:"เสียงร้อง: ปิด", btn_rec:"บันทึก", hp_note:"แนะนำให้ใส่หูฟัง", sec_new:"มาใหม่ล่าสุด", sec_studios:"สตูดิโอเรือธง", sec_games:"เกมอาร์เคด", sec_pg:"ซาวด์เพลย์กราวด์", lbl_score:"คะแนน", lbl_combo:"คอมโบ", lbl_best:"สูงสุด", lbl_wave:"เวฟ", lbl_level:"เลเวล", lbl_privacy:"ความเป็นส่วนตัว", lbl_legal:"กฎหมาย", btn_start:"เริ่ม" },
es: { nav_home:"Inicio", nav_new:"Novedades", nav_studios:"Estudios", nav_games:"Juegos", nav_pg:"Lab Sonoro", nav_all:"Todas", nav_ranks:"Ranking", btn_full:"Pantalla", btn_exit:"Salir", btn_share:"Compartir", btn_guide:"Guía", btn_audio_on:"Audio: ON", btn_audio_off:"Audio: OFF", btn_play:"Play", btn_pause:"Pausa", btn_resume:"Seguir", btn_shuffle:"Aleatorio", btn_vocals_on:"Voz: ON", btn_vocals_off:"Voz: OFF", btn_rec:"Grabar", hp_note:"Mejor con auriculares", sec_new:"Nuevos Lanzamientos", sec_studios:"Estudios Principales", sec_games:"Juegos", sec_pg:"Laboratorio Sonoro", lbl_score:"PUNTOS", lbl_combo:"COMBO", lbl_best:"RÉCORD", lbl_wave:"OLEADA", lbl_level:"NIVEL", lbl_privacy:"Privacidad", lbl_legal:"Legal", btn_start:"Iniciar" },
ja: { nav_home:"ホーム", nav_new:"新作", nav_studios:"スタジオ", nav_games:"ゲーム", nav_pg:"サウンド", nav_all:"全アプリ", nav_ranks:"ランキング", btn_full:"全画面", btn_exit:"終了", btn_share:"共有", btn_guide:"ガイド", btn_audio_on:"音声: ON", btn_audio_off:"音声: OFF", btn_play:"再生", btn_pause:"一時停止", btn_resume:"再開", btn_shuffle:"シャッフル", btn_vocals_on:"ボーカル: ON", btn_vocals_off:"ボーカル: OFF", btn_rec:"録音", hp_note:"ヘッドホン推奨", sec_new:"新作リリース", sec_studios:"スタジオ", sec_games:"ゲーム", sec_pg:"サウンド", lbl_score:"スコア", lbl_combo:"コンボ", lbl_best:"ベスト", lbl_wave:"ウェーブ", lbl_level:"レベル", lbl_privacy:"プライバシー", lbl_legal:"法務", btn_start:"スタート" },
ko: { nav_home:"홈", nav_new:"신작", nav_studios:"스튜디오", nav_games:"게임", nav_pg:"사운드", nav_all:"전체", nav_ranks:"랭킹", btn_full:"전체화면", btn_exit:"나가기", btn_share:"공유", btn_guide:"가이드", btn_audio_on:"오디오: ON", btn_audio_off:"오디오: OFF", btn_play:"재생", btn_pause:"일시정지", btn_resume:"재개", btn_shuffle:"셔플", btn_vocals_on:"보컬: ON", btn_vocals_off:"보컬: OFF", btn_rec:"녹화", hp_note:"헤드폰 권장", sec_new:"신규 출시", sec_studios:"대표 스튜디오", sec_games:"게임 아케이드", sec_pg:"사운드", lbl_score:"점수", lbl_combo:"콤보", lbl_best:"최고", lbl_wave:"웨이브", lbl_level:"레벨", lbl_privacy:"개인정보", lbl_legal:"법률", btn_start:"시작" },
fr: { nav_home:"Accueil", nav_new:"Nouveautés", nav_studios:"Studios", nav_games:"Jeux", nav_pg:"Labo Son", nav_all:"Toutes", nav_ranks:"Classement", btn_full:"Plein écran", btn_exit:"Quitter", btn_share:"Partager", btn_guide:"Guide", btn_audio_on:"Audio: ON", btn_audio_off:"Audio: OFF", btn_play:"Lire", btn_pause:"Pause", btn_resume:"Reprendre", btn_shuffle:"Aléatoire", btn_vocals_on:"Voix: ON", btn_vocals_off:"Voix: OFF", btn_rec:"Enreg.", hp_note:"Idéal au casque", sec_new:"Nouvelles Sorties", sec_studios:"Studios Phares", sec_games:"Jeux", sec_pg:"Terrain Sonore", lbl_score:"SCORE", lbl_combo:"COMBO", lbl_best:"MEILLEUR", lbl_wave:"VAGUE", lbl_level:"NIV", lbl_privacy:"Confidentialité", lbl_legal:"Mentions", btn_start:"Démarrer" },
de: { nav_home:"Start", nav_new:"Neuheiten", nav_studios:"Studios", nav_games:"Spiele", nav_pg:"Klanglabor", nav_all:"Alle", nav_ranks:"Rangliste", btn_full:"Vollbild", btn_exit:"Beenden", btn_share:"Teilen", btn_guide:"Hilfe", btn_audio_on:"Audio: AN", btn_audio_off:"Audio: AUS", btn_play:"Start", btn_pause:"Pause", btn_resume:"Weiter", btn_shuffle:"Zufall", btn_vocals_on:"Gesang: AN", btn_vocals_off:"Gesang: AUS", btn_rec:"Aufn.", hp_note:"Mit Kopfhörern", sec_new:"Neuerscheinungen", sec_studios:"Studios", sec_games:"Spiele", sec_pg:"Klanglabor", lbl_score:"PUNKTE", lbl_combo:"KOMBO", lbl_best:"BEST", lbl_wave:"WELLE", lbl_level:"LVL", lbl_privacy:"Datenschutz", lbl_legal:"Recht", btn_start:"Starten" },
pt: { nav_home:"Início", nav_new:"Lançamentos", nav_studios:"Estúdios", nav_games:"Jogos", nav_pg:"Som Lab", nav_all:"Todos", nav_ranks:"Ranking", btn_full:"Tela Cheia", btn_exit:"Sair", btn_share:"Compartilhar", btn_guide:"Guia", btn_audio_on:"Áudio: ON", btn_audio_off:"Áudio: OFF", btn_play:"Tocar", btn_pause:"Pausa", btn_resume:"Continuar", btn_shuffle:"Aleatório", btn_vocals_on:"Voz: ON", btn_vocals_off:"Voz: OFF", btn_rec:"Gravar", hp_note:"Melhor com fones", sec_new:"Novos Lançamentos", sec_studios:"Estúdios", sec_games:"Jogos", sec_pg:"Som Lab", lbl_score:"PONTOS", lbl_combo:"COMBO", lbl_best:"RECORDE", lbl_wave:"ONDA", lbl_level:"NVL", lbl_privacy:"Privacidade", lbl_legal:"Legal", btn_start:"Iniciar" },
zh: { nav_home:"首页", nav_new:"最新发布", nav_studios:"工作室", nav_games:"游戏", nav_pg:"声音游乐场", nav_all:"全部", nav_ranks:"排行榜", btn_full:"全屏", btn_exit:"退出", btn_share:"分享", btn_guide:"指南", btn_audio_on:"音频: 开", btn_audio_off:"音频: 关", btn_play:"播放", btn_pause:"暂停", btn_resume:"继续", btn_shuffle:"随机混音", btn_vocals_on:"人声: 开", btn_vocals_off:"人声: 关", btn_rec:"录制", hp_note:"建议佩戴耳机", sec_new:"最新发布", sec_studios:"旗舰工作室", sec_games:"游戏厅", sec_pg:"声音游乐场", lbl_score:"得分", lbl_combo:"连击", lbl_best:"最高", lbl_wave:"波次", lbl_level:"关卡", lbl_privacy:"隐私", lbl_legal:"法律", btn_start:"开始" },
id: { nav_home:"Beranda", nav_new:"Rilis Baru", nav_studios:"Studio", nav_games:"Game", nav_pg:"Taman Suara", nav_all:"Semua", nav_ranks:"Peringkat", btn_full:"Layar Penuh", btn_exit:"Keluar", btn_share:"Bagikan", btn_guide:"Panduan", btn_audio_on:"Audio: ON", btn_audio_off:"Audio: OFF", btn_play:"Mulai", btn_pause:"Jeda", btn_resume:"Lanjut", btn_shuffle:"Acak", btn_vocals_on:"Vokal: ON", btn_vocals_off:"Vokal: OFF", btn_rec:"Rekam", hp_note:"Lebih baik pakai headphone", sec_new:"Rilis Terbaru", sec_studios:"Studio Utama", sec_games:"Game", sec_pg:"Taman Suara", lbl_score:"SKOR", lbl_combo:"KOMBO", lbl_best:"TERBAIK", lbl_wave:"WAVE", lbl_level:"LVL", lbl_privacy:"Privasi", lbl_legal:"Hukum", btn_start:"Mulai" }
};
const CTRL_MAP = {
"PLAY":"btn_play", "▶ PLAY":"btn_play", "PAUSE":"btn_pause", "⏸ PAUSE":"btn_pause", "RESUME":"btn_resume",
"AUDIO: ON":"btn_audio_on", "AUDIO: OFF":"btn_audio_off", "EXIT":"btn_exit", "✕ EXIT":"btn_exit",
"FULL":"btn_full", "⛶ FULL":"btn_full", "GUIDE":"btn_guide", "? GUIDE":"btn_guide",
"SHUFFLE":"btn_shuffle", "🎲 SHUFFLE":"btn_shuffle", "PRIVACY":"lbl_privacy", "LEGAL & IP":"lbl_legal"
};
let currentLang = "en";
function t(key, fb) { const p = DICT[currentLang] || DICT.en; return p[key] || DICT.en[key] || fb || key; }
function syncLinks() {
document.querySelectorAll("a[href]").forEach((a) => {
const raw = a.getAttribute("href");
if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("javascript:")) return;
const isInt = raw.startsWith("./") || raw.startsWith("/"), isEco = /markets\.priovex\.app|labs\.priovex\.app/i.test(raw);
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
const pre = orig.startsWith("✕") ? "✕ " : (orig.startsWith("⛶") ? "⛶ " : (orig.startsWith("?") ? "? " : (orig.startsWith("🎲") ? "🎲 " : "")));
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
applyToDom(); return currentLang;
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
if (res.ok) { const txt = await res.text(), m = txt.match(/^loc=([A-Z]{2})/m); if (m && m[1] && IP_MAP[m[1]]) { setLang(IP_MAP[m[1]], false); return; } }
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
.pvx-lang-sel { padding: 0 8px; max-width: 92px; text-overflow: ellipsis; }
.pvx-core-btn:hover, .pvx-lang-sel:hover { border-color: #38bdf8; background: rgba(16, 34, 62, 0.98); color: #fff; }
.pvx-core-btn.on { background: rgba(52, 211, 153, 0.18); border-color: rgba(52, 211, 153, 0.55); color: #a7f3d0; }
.pvx-core-btn.pvx-exit-btn { border-color: rgba(251, 113, 133, 0.55); background: rgba(88, 16, 34, 0.88); color: #ffe4e6; }
.pvx-core-btn.pvx-exit-btn:hover { background: #e11d48; border-color: #fda4af; color: #fff; }
.pvx-core-btn.pvx-share-btn { border-color: rgba(56, 189, 248, 0.52); background: rgba(14, 165, 233, 0.16); color: #bae6fd; }
.pvx-core-btn.pvx-share-btn:hover { background: #0ea5e9; color: #04101d; border-color: #7dd3fc; }
.pvx-core-btn.pvx-exit-btn, .ub-btn.exit, .tab-pill.exit, .nav-pill.exit, .pill.exit {
position: sticky; right: 0; z-index: 8;
box-shadow: -8px 0 14px rgba(5, 8, 17, 0.92);
}
.pvx-quick-exit-pin {
position: fixed; top: max(9px, env(safe-area-inset-top)); right: 10px; z-index: 99994;
display: inline-flex; align-items: center; gap: 5px;
}
.pvx-quick-exit-pin button {
appearance: none; height: 32px; padding: 0 12px; border-radius: 999px; cursor: pointer;
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
font-size: 11.5px; font-weight: 800; touch-action: manipulation;
display: inline-flex; align-items: center; gap: 4px; white-space: nowrap;
}
.pvx-qe-share { border: 1px solid rgba(56, 189, 248, 0.55); background: rgba(9, 17, 32, 0.94); color: #bae6fd; }
.pvx-qe-exit { border: 1px solid rgba(251, 113, 133, 0.72); background: rgba(136, 19, 55, 0.94); color: #fff1f2; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55); }
.pvx-qe-exit:hover { background: #e11d48; color: #fff; }
.card-share {
height: 36px; width: 36px; padding: 0; border-radius: 9px; border: 1px solid rgba(56, 189, 248, 0.34);
background: rgba(14, 165, 233, 0.12); color: #7dd3fc; font-size: 13px; font-weight: 800; cursor: pointer;
display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; touch-action: manipulation;
}
.card-share:hover { background: #38bdf8; color: #04101d; border-color: #7dd3fc; }

      .pvx-m-only { display: none !important; }
      .pvx-core-btn.pvx-more-btn { display: none; border-color: rgba(148, 163, 184, 0.42); background: rgba(15, 23, 42, 0.94); color: #f8fafc; font-weight: 900; letter-spacing: 0.08em; }
      .pvx-core-btn.pvx-more-btn:hover { border-color: #38bdf8; color: #38bdf8; }

      /* Native Mobile Bottom Navigation Dock (Hub & Directory Pages) */
      #pvxMobileNav {
        display: none;
        position: fixed; left: 0; right: 0; bottom: 0; z-index: 99988;
        background: rgba(6, 10, 20, 0.97);
        border-top: 1px solid rgba(56, 189, 248, 0.22);
        box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.62);
        padding: 6px 8px calc(7px + env(safe-area-inset-bottom, 0px));
        grid-template-columns: repeat(5, 1fr); gap: 4px;
        font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif;
      }
      #pvxMobileNav .mn-item {
        appearance: none; border: 1px solid transparent; background: transparent;
        color: #94a3b8; text-decoration: none; border-radius: 12px;
        padding: 5px 2px 4px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
        font-size: 9.5px; font-weight: 700; letter-spacing: 0.02em; cursor: pointer; touch-action: manipulation;
        transition: color 0.14s ease, background 0.14s ease, border-color 0.14s ease;
      }
      #pvxMobileNav .mn-item svg { width: 19px; height: 19px; stroke: currentColor; fill: none; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
      #pvxMobileNav .mn-item.active {
        color: #38bdf8; background: rgba(56, 189, 248, 0.13); border-color: rgba(56, 189, 248, 0.34);
      }
      #pvxMobileNav .mn-item.active-gm {
        color: #c084fc; background: rgba(168, 85, 247, 0.16); border-color: rgba(168, 85, 247, 0.42);
      }
      #pvxMobileNav .mn-item.rk { color: #fde68a; }

      /* Slide-Up Obsidian Quick Sheet (Universal Mobile Settings & App Controls) */
      #pvxSheetBackdrop {
        position: fixed; inset: 0; z-index: 100012; background: rgba(2, 5, 12, 0.76);
        display: none; align-items: flex-end; justify-content: center;
        font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif;
      }
      #pvxSheetBackdrop.open { display: flex; }
      .pvx-sheet {
        width: min(500px, 100%); max-height: 82dvh; overflow-y: auto;
        background: linear-gradient(180deg, #0e1629 0%, #070b15 100%);
        border: 1px solid rgba(56, 189, 248, 0.36); border-bottom: none;
        border-radius: 22px 22px 0 0;
        padding: 10px 16px calc(18px + env(safe-area-inset-bottom, 0px));
        box-shadow: 0 -18px 54px rgba(0, 0, 0, 0.82); color: #f1f5f9;
        display: flex; flex-direction: column; gap: 12px;
      }
      .pvx-sheet-handle { width: 40px; height: 4px; border-radius: 999px; background: rgba(148, 163, 184, 0.36); margin: 0 auto 2px; }
      .pvx-sheet-hdr { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
      .pvx-sheet-hdr strong { font-size: 14px; font-weight: 800; letter-spacing: 0.04em; color: #f8fafc; }
      .pvx-sheet-hdr span { font-family: ui-monospace, monospace; font-size: 10px; color: #38bdf8; }
      .pvx-sheet-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
      .pvx-sheet-btn {
        appearance: none; min-height: 44px; padding: 9px 12px; border-radius: 13px;
        border: 1px solid rgba(148, 163, 184, 0.22); background: rgba(17, 25, 44, 0.92);
        color: #f1f5f9; font-size: 12.5px; font-weight: 700; cursor: pointer; text-decoration: none;
        display: flex; align-items: center; justify-content: center; gap: 6px; touch-action: manipulation;
      }
      .pvx-sheet-btn.hi { border-color: rgba(56, 189, 248, 0.5); background: rgba(14, 165, 233, 0.16); color: #bae6fd; }
      .pvx-sheet-btn.gold { border-color: rgba(245, 166, 66, 0.5); background: rgba(245, 166, 66, 0.14); color: #fde68a; }
      .pvx-sheet-btn.on { border-color: rgba(52, 211, 153, 0.55); background: rgba(52, 211, 153, 0.16); color: #a7f3d0; }
      .pvx-sheet-btn.danger { border-color: rgba(251, 113, 133, 0.58); background: rgba(136, 19, 55, 0.72); color: #ffe4e6; grid-column: 1 / -1; }
      .pvx-sheet-lang-row {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 9px 12px; border-radius: 13px; background: rgba(15, 23, 42, 0.86);
        border: 1px solid rgba(148, 163, 184, 0.20); font-size: 12px; font-weight: 700; color: #cbd5e1;
      }
      .pvx-sheet-lang-row .pvx-lang-sel { max-width: 170px; height: 34px; font-size: 12px; padding: 0 10px; }

      /* Mobile Consolidation & Luxury Polish (<= 768px) */
      @media (max-width: 768px) {
        .pvx-m-hide { display: none !important; }
        .pvx-m-only { display: inline-flex !important; }
        .pvx-core-btn.pvx-more-btn { display: inline-flex !important; }
        .pvx-core-slot-group > .pvx-lang-sel,
        .pvx-core-slot-group > .pvx-desk-only { display: none !important; }
        body.pvx-has-mnav { padding-bottom: calc(74px + env(safe-area-inset-bottom, 0px)) !important; }
        body.pvx-has-mnav #pvxMobileNav { display: grid !important; }

        /* Transform modals into ergonomic thumb-friendly Bottom Sheets on mobile */
        #pvxTutorialBackdrop, #pvxVexoraBackdrop, #pvxLumavexBackdrop, #pvxScoresBackdrop, #pvxShareBackdrop, #pvxLegalBackdrop {
          align-items: flex-end !important; padding: 0 !important;
        }
        #pvxTutorialBackdrop .pvx-tut-card,
        #pvxVexoraBackdrop .vx-card,
        #pvxLumavexBackdrop .vx-card,
        #pvxScoresBackdrop .vx-card,
        #pvxShareBackdrop .vx-card,
        #pvxLegalBackdrop > div {
          width: 100% !important; max-width: 100% !important;
          border-radius: 22px 22px 0 0 !important; border-bottom: none !important;
          padding-bottom: calc(18px + env(safe-area-inset-bottom, 0px)) !important;
          max-height: 86dvh !important;
        }

        /* Refine floating vocal pill on mobile so it never collides with bottom docks */
        #pvxStudioVocalBtn {
          top: calc(52px + env(safe-area-inset-top, 0px)) !important;
          bottom: auto !important; left: 10px !important;
          font-size: 10px !important; padding: 5px 10px !important;
        }
        /* Larger touch-friendly range slider thumbs on mobile */
        input[type="range"]::-webkit-slider-thumb { width: 18px; height: 18px; }
      }

      .pvx-core-btn.pvx-score-btn { border-color: rgba(245, 166, 66, 0.52); background: rgba(245, 166, 66, 0.14); color: #fde68a; }
.pvx-core-floating-bar { position: fixed; top: max(8px, env(safe-area-inset-top)); right: 10px; z-index: 99990; display: inline-flex; align-items: center; gap: 5px; padding: 4px 6px; border-radius: 999px; background: rgba(6, 12, 24, 0.94); border: 1px solid rgba(56, 189, 248, 0.34); }
@media (max-width: 720px) { .pvx-core-btn, .pvx-lang-sel { height: 26px; padding: 0 7px; font-size: 10.5px; } .pvx-lang-sel { max-width: 66px; } }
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
const wImg = getWideLogoImg(); if (!ctx2d || !wImg.complete || !wImg.naturalWidth) return;
const th = Math.max(20, Math.min(36, Math.round(height * 0.04))), tw = Math.round(th * (wImg.naturalWidth / wImg.naturalHeight)), pad = Math.max(12, Math.round(width * 0.018));
ctx2d.save(); ctx2d.globalAlpha = 0.85; ctx2d.drawImage(wImg, width - tw - pad, height - th - pad, tw, th); ctx2d.restore();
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
{ id:"warmpoly", name:"Warm Analog Poly",  wave:"triangle", lpf:1550, q:0.95 },
{ id:"fmglass",  name:"FM Crystal Pluck",  wave:"sine",     lpf:2100, q:0.85 },
{ id:"rhodes",   name:"Velvet Rhodes",     wave:"triangle", lpf:1320, q:0.90 },
{ id:"bowed",    name:"Bowed Harmonics",   wave:"sawtooth", lpf:920,  q:1.25 },
{ id:"resarp",   name:"Warm Analog Arp",   wave:"triangle", lpf:1280, q:1.35 },
{ id:"marimba",  name:"Rosewood Mallet",   wave:"sine",     lpf:1650, q:0.75 }
];
function clampFreq(hz, role) {
let f = Number(hz) || 220;
const bounds = role === "bass" ? [44, 230] : (role === "vocal" ? [130, 560] : [75, 1380]);
while (f < bounds[0] && f > 1) f *= 2;
while (f > bounds[1]) f *= 0.5;
return Math.max(bounds[0], Math.min(bounds[1], f));
}
function clampMidi(m, role) {
let n = Math.round(Number(m) || 60);
const bounds = role === "bass" ? [30, 56] : (role === "vocal" ? [48, 72] : [40, 86]);
while (n < bounds[0]) n += 12;
while (n > bounds[1]) n -= 12;
return n;
}
function midiToFreq(m, role) { return clampFreq(440 * Math.pow(2, (m - 69) / 12), role); }
function euclidean(steps, pulses, rot) {
const out = new Array(steps).fill(0);
if (pulses <= 0) return out;
for (let i = 0; i < pulses; i++) out[(Math.floor((i * steps) / pulses) + (rot || 0)) % steps] = 1;
return out;
}
const VOWEL_FORMANTS = {
ah: [660, 1120, 2440, 3200],
eh: [520, 1780, 2480, 3300],
oo: [330, 860,  2240, 3100],
oh: [460, 920,  2380, 3150],
mm: [280, 740,  2180, 2980]
};
const VOCAL_STYLES = {
soul:    { label:"Soul Vocals",     vowels:["oh","ah","mm","eh"], baseOct:0,  vibHz:5.1, vibCents:16, breath:0.12, glide:0.09, dur:1.65, atk:0.14, gain:0.32 },
choir:   { label:"Cathedral Choir", vowels:["oo","oh","ah","mm"], baseOct:0,  vibHz:4.6, vibCents:12, breath:0.09, glide:0.16, dur:2.60, atk:0.42, gain:0.30 },
liquid:  { label:"Liquid Vocals",   vowels:["ah","eh","oo","oh"], baseOct:12, vibHz:5.4, vibCents:14, breath:0.16, glide:0.07, dur:1.25, atk:0.08, gain:0.28 },
chamber: { label:"Chamber Hum",     vowels:["mm","oo","oh"],      baseOct:0,  vibHz:4.5, vibCents:10, breath:0.11, glide:0.14, dur:2.10, atk:0.26, gain:0.29 },
jazz:    { label:"Jazz Soul",       vowels:["oh","eh","ah","mm"], baseOct:0,  vibHz:5.2, vibCents:18, breath:0.13, glide:0.08, dur:1.35, atk:0.10, gain:0.30 },
guofeng: { label:"Silk Falsetto",   vowels:["eh","oo","ah","oh"], baseOct:12, vibHz:5.6, vibCents:20, breath:0.15, glide:0.13, dur:2.15, atk:0.20, gain:0.26 },
morlam:  { label:"Mor Lam Chant",   vowels:["ah","eh","oh","ah"], baseOct:0,  vibHz:5.8, vibCents:22, breath:0.11, glide:0.06, dur:0.95, atk:0.05, gain:0.32 },
phonk:   { label:"Memphis Chop",    vowels:["oh","ah","mm"],      baseOct:-5, vibHz:4.4, vibCents:10, breath:0.08, glide:0.05, dur:0.75, atk:0.03, gain:0.34 },
ambient: { label:"Ethereal Voice",  vowels:["oo","mm","ah","oh"], baseOct:0,  vibHz:4.7, vibCents:11, breath:0.14, glide:0.18, dur:2.40, atk:0.36, gain:0.28 }
};
function createVocalEngine(ac, destBus, styleId) {
const st = VOCAL_STYLES[styleId] || VOCAL_STYLES.soul;
let enabled = false, autoTimer = null, phraseIdx = 0;
const bLen = Math.floor((ac.sampleRate || 44100) * 1.5);
const breathBuf = ac.createBuffer(1, bLen, ac.sampleRate || 44100);
const bd = breathBuf.getChannelData(0);
let b0 = 0, b1 = 0;
for (let i = 0; i < bLen; i++) {
const w = Math.random() * 2 - 1;
b0 = 0.96 * b0 + w * 0.08; b1 = 0.85 * b1 + b0 * 0.25;
bd[i] = b1 * 0.45;
}
const vocBus = ac.createGain();
vocBus.gain.value = 0.0001;
const vocHp = ac.createBiquadFilter(); vocHp.type = "highpass"; vocHp.frequency.value = 115; vocHp.Q.value = 0.7071;
const vocDeEss = ac.createBiquadFilter(); vocDeEss.type = "peaking"; vocDeEss.frequency.value = 3400; vocDeEss.Q.value = 1.6; vocDeEss.gain.value = -3.5;
const vocLp = ac.createBiquadFilter(); vocLp.type = "lowpass"; vocLp.frequency.value = 4600; vocLp.Q.value = 0.7071;
vocBus.connect(vocHp).connect(vocDeEss).connect(vocLp).connect(destBus || ac.destination);
const N = 16, rW = new Float32Array(N), iW = new Float32Array(N);
for (let k = 1; k < N; k++) iW[k] = Math.pow(1 / k, 1.38) * (k === 1 ? 1.0 : (k === 2 ? 0.65 : 0.48));
const glottalWave = ac.createPeriodicWave(rW, iW);
function singNote(midi, durOverride, vowelOverride) {
if (!enabled || !ac || ac.state !== "running") return;
const now = ac.currentTime;
const safeMidi = clampMidi((midi || 57) + st.baseOct, "vocal");
const freq = midiToFreq(safeMidi, "vocal");
const dur = durOverride || st.dur;
const vKey = vowelOverride || st.vowels[phraseIdx % st.vowels.length];
const nextVKey = st.vowels[(phraseIdx + 1) % st.vowels.length];
const fA = VOWEL_FORMANTS[vKey] || VOWEL_FORMANTS.oh;
const fB = VOWEL_FORMANTS[nextVKey] || VOWEL_FORMANTS.ah;
phraseIdx++;
const o1 = ac.createOscillator(), o2 = ac.createOscillator();
o1.setPeriodicWave(glottalWave); o2.setPeriodicWave(glottalWave);
o1.frequency.setValueAtTime(freq * 0.96, now);
o1.frequency.exponentialRampToValueAtTime(freq, now + st.glide);
o2.frequency.setValueAtTime(freq * 0.964, now);
o2.frequency.exponentialRampToValueAtTime(freq * 1.0035, now + st.glide);
const vib = ac.createOscillator(), vibG = ac.createGain();
vib.frequency.value = st.vibHz + (Math.random() - 0.5) * 0.5;
vibG.gain.setValueAtTime(0.001, now);
vibG.gain.linearRampToValueAtTime(freq * (st.vibCents / 1200), now + Math.min(0.45, dur * 0.45));
vib.connect(vibG); vibG.connect(o1.frequency); vibG.connect(o2.frequency);
const voiceSrc = ac.createGain(); voiceSrc.gain.value = 0.52;
o1.connect(voiceSrc); o2.connect(voiceSrc);
const br = ac.createBufferSource(); br.buffer = breathBuf; br.loop = true;
const brBp = ac.createBiquadFilter(); brBp.type = "bandpass"; brBp.frequency.value = 1850; brBp.Q.value = 1.1;
const brG = ac.createGain(); brG.gain.value = st.breath;
br.connect(brBp).connect(brG).connect(voiceSrc);
const env = ac.createGain();
env.gain.setValueAtTime(0.0005, now);
env.gain.linearRampToValueAtTime(st.gain, now + st.atk);
env.gain.setTargetAtTime(st.gain * 0.72, now + st.atk + dur * 0.25, dur * 0.25);
env.gain.exponentialRampToValueAtTime(0.0004, now + dur);
const fWeights = [0.60, 0.36, 0.16, 0.08];
const fQs = [5.5, 7.5, 9.0, 10.0];
for (let k = 0; k < 4; k++) {
const bp = ac.createBiquadFilter();
bp.type = "bandpass";
bp.frequency.setValueAtTime(fA[k], now);
bp.frequency.exponentialRampToValueAtTime(fB[k], now + dur * 0.75);
bp.Q.value = fQs[k];
const fg = ac.createGain(); fg.gain.value = fWeights[k];
voiceSrc.connect(bp).connect(fg).connect(env);
}
let out = env;
if (ac.createStereoPanner) {
const p = ac.createStereoPanner();
p.pan.value = Math.sin(phraseIdx * 1.4) * 0.32;
env.connect(p); out = p;
}
out.connect(vocBus);
o1.start(now); o2.start(now); vib.start(now); br.start(now, Math.random());
const stopAt = now + dur + 0.08;
o1.stop(stopAt); o2.stop(stopAt); vib.stop(stopAt); br.stop(stopAt);
}
function setEnabled(on, autoScaleFn) {
enabled = !!on;
if (ac && vocBus) vocBus.gain.setTargetAtTime(enabled ? 0.95 : 0.0001, ac.currentTime, 0.06);
clearInterval(autoTimer);
if (enabled && typeof autoScaleFn === "function") {
const trigger = () => {
if (!enabled || !ac || ac.state !== "running") return;
const info = autoScaleFn();
if (info && info.midi) singNote(info.midi, info.dur || st.dur);
};
setTimeout(trigger, 120);
autoTimer = setInterval(trigger, Math.max(1400, Math.round(st.dur * 1350)));
}
return enabled;
}
return { style: st, isEnabled: () => enabled, setEnabled, singNote, stop: () => setEnabled(false) };
}
function createMusicGenome(scopeKey) {
const rng = window.PRIOVEX_RNG, key = scopeKey || "global";
const mode = rng.pickItem(MODES, "vx_mode_" + key);
const rhythm = rng.pickItem(RHYTHMS, "vx_rhy_" + key);
const timbre = rng.pickItem(TIMBRES, "vx_tim_" + key);
const rootMidi = 41 + rng.pickIndex(12, "vx_root_" + key);
const bpm = rng.rangeInt(rhythm.minBpm, rhythm.maxBpm);
const steps = rhythm.steps;
let kickPat = euclidean(steps, rhythm.kP, 0), snarePat = euclidean(steps, rhythm.sP, Math.floor(steps / 4));
if (rhythm.style === "dnb" && steps === 16) { kickPat = [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0]; snarePat = [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0]; }
else if (rhythm.style === "2step" && steps === 16) { kickPat = [1,0,0,0, 0,0,0,1, 0,0,1,0, 0,0,0,0]; snarePat = [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0]; }
else if (rhythm.style === "half" && steps === 16) { kickPat = [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0]; snarePat = [0,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0]; }
const hatPat = euclidean(steps, rhythm.hP, rng.rangeInt(0, 2));
const percPat = euclidean(steps, rng.rangeInt(3, 6), rng.rangeInt(1, 5));
const arpPat = euclidean(steps, rng.rangeInt(5, Math.min(11, steps - 2)), rng.rangeInt(0, 3));
const progBank = [[0,3,4,2],[0,5,3,4],[0,2,5,3],[0,4,1,5],[0,3,5,1],[0,1,4,2]];
const chordDegs = rng.pickItem(progBank, "vx_prog_" + key);
const motif = []; let cur = rng.rangeInt(0, mode.iv.length - 1);
for (let i = 0; i < 8; i++) { motif.push(cur); cur = (cur + rng.pickItem([-2,-1,1,2,3]) + mode.iv.length * 4) % mode.iv.length; }
return {
version: ENGINE_VERSION, mode, rhythm, timbre, rootMidi, rootName: NOTE_NAMES[rootMidi % 12],
bpm, swing: rhythm.swing, steps, kickPat, snarePat, hatPat, percPat, arpPat, chordDegs, motif
};
}
function degreeToMidi(genome, deg, octShift) {
const iv = genome.mode.iv, len = iv.length, d = ((deg % len) + len) % len;
return clampMidi(genome.rootMidi + iv[d] + (Math.floor(deg / len) + (octShift || 0)) * 12, "melodic");
}
function createSession(opts) {
const scope = (opts && opts.scope) || "app";
let genome = createMusicGenome(scope);
let ac = null, sumBus = null, masterGain = null, analyser = null, mediaDest = null, noiseBuf = null;
let masterFilter = null, delayL = null, delayR = null, delaySend = null, vocalEng = null;
let running = false, paused = false, enabled = true, energy = 0.35, turbo = 0, level = 1;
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
sumBus = ac.createGain(); sumBus.gain.value = 0.46;
const hpf = ac.createBiquadFilter(); hpf.type = "highpass"; hpf.frequency.value = 38; hpf.Q.value = 0.7071;
const deHarsh = ac.createBiquadFilter(); deHarsh.type = "peaking"; deHarsh.frequency.value = 3100; deHarsh.Q.value = 1.2; deHarsh.gain.value = -2.5;
masterFilter = ac.createBiquadFilter(); masterFilter.type = "lowpass"; masterFilter.frequency.value = 11500; masterFilter.Q.value = 0.7071;
delaySend = ac.createGain(); delaySend.gain.value = 0.22;
delayL = ac.createDelay(1.5); delayR = ac.createDelay(1.5);
const dt = Math.min(0.65, (60 / genome.bpm) * 0.75);
delayL.delayTime.value = dt; delayR.delayTime.value = dt * 0.5;
const dLp = ac.createBiquadFilter(); dLp.type = "lowpass"; dLp.frequency.value = 1900;
const fbL = ac.createGain(); fbL.gain.value = 0.28;
const fbR = ac.createGain(); fbR.gain.value = 0.26;
const dRet = ac.createGain(); dRet.gain.value = 0.30;
delaySend.connect(dLp); dLp.connect(delayL); delayL.connect(fbL).connect(delayR); delayR.connect(fbR).connect(delayL);
delayL.connect(dRet); delayR.connect(dRet); dRet.connect(sumBus);
const limiter = ac.createDynamicsCompressor();
limiter.threshold.value = -2.2; limiter.knee.value = 6; limiter.ratio.value = 12; limiter.attack.value = 0.003; limiter.release.value = 0.12;
masterGain = ac.createGain(); masterGain.gain.value = enabled ? 0.82 : 0.0001;
analyser = ac.createAnalyser(); analyser.fftSize = 256; analyser.smoothingTimeConstant = 0.8;
sumBus.connect(hpf).connect(deHarsh).connect(masterFilter).connect(limiter).connect(masterGain).connect(analyser).connect(ac.destination);
if (ac.createMediaStreamDestination) { mediaDest = ac.createMediaStreamDestination(); masterGain.connect(mediaDest); }
vocalEng = createVocalEngine(ac, sumBus, (opts && opts.vocalStyle) || "ambient");
return true;
}
function panRoute(node, panVal) {
if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-0.85, Math.min(0.85, panVal || 0)); node.connect(p); return p; }
return node;
}
function trigKick(t, vel) {
const o = ac.createOscillator(), g = ac.createGain();
o.type = "sine"; o.frequency.setValueAtTime(112, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.068);
g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.50 * vel, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.24);
o.connect(g).connect(sumBus); o.start(t); o.stop(t + 0.26);
}
function trigSnare(t, vel) {
const n = ac.createBufferSource(); n.buffer = noiseBuf;
const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1480; bp.Q.value = 1.1;
const g = ac.createGain(); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.20 * vel, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.13);
n.connect(bp).connect(g).connect(sumBus); n.start(t, Math.random()); n.stop(t + 0.15);
}
function trigHat(t, vel, pan) {
const n = ac.createBufferSource(); n.buffer = noiseBuf;
const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 5400; bp.Q.value = 0.9;
const g = ac.createGain(); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.075 * vel, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.042);
const out = panRoute(g, pan); n.connect(bp).connect(g); out.connect(sumBus); n.start(t, Math.random()); n.stop(t + 0.055);
}
function trigBass(t, midi, dur, vel) {
const o = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain();
o.type = "triangle";
o.frequency.setValueAtTime(midiToFreq(midi - 12, "bass"), t);
lp.type = "lowpass"; lp.frequency.setValueAtTime(220 + energy * 300 + turbo * 200, t); lp.frequency.exponentialRampToValueAtTime(115, t + dur);
g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.25 * vel, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
o.connect(lp).connect(g).connect(sumBus); o.start(t); o.stop(t + dur + 0.04);
}
function trigSynth(t, midi, dur, vel, pan) {
const tb = genome.timbre, f = midiToFreq(midi, "melodic");
const o1 = ac.createOscillator(), o2 = ac.createOscillator();
o1.type = tb.wave; o2.type = "sine";
o1.frequency.setValueAtTime(f, t); o2.frequency.setValueAtTime(clampFreq(f * (tb.id === "fmglass" ? 1.5 : 1.003), "melodic"), t);
const lp = ac.createBiquadFilter(); lp.type = "lowpass";
lp.frequency.setValueAtTime(Math.min(3400, tb.lpf * (0.7 + energy * 0.55 + turbo * 0.35)), t);
lp.frequency.exponentialRampToValueAtTime(360, t + dur); lp.Q.value = tb.q;
const g = ac.createGain(); g.gain.setValueAtTime(0.0008, t); g.gain.linearRampToValueAtTime(0.13 * vel, t + (tb.id === "bowed" ? 0.08 : 0.012)); g.gain.exponentialRampToValueAtTime(0.0006, t + dur);
const g2 = ac.createGain(); g2.gain.value = 0.35;
o1.connect(lp); o2.connect(g2).connect(lp); lp.connect(g);
const out = panRoute(g, pan); out.connect(sumBus); out.connect(delaySend);
o1.start(t); o2.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
}
function trigPadChord(t, rootDeg, dur) {
[0, 2, 4].forEach((off, idx) => {
const m = degreeToMidi(genome, rootDeg + off, 0);
const o = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain();
o.type = idx === 0 ? "sine" : "triangle"; o.frequency.setValueAtTime(midiToFreq(m, "melodic"), t);
lp.type = "lowpass"; lp.frequency.value = 820 + energy * 520;
g.gain.setValueAtTime(0.0006, t); g.gain.linearRampToValueAtTime(0.06, t + Math.min(0.45, dur * 0.3)); g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
const out = panRoute(g, (idx - 1) * 0.45); o.connect(lp).connect(g); out.connect(sumBus); out.connect(delaySend);
o.start(t); o.stop(t + dur + 0.06);
});
}
function scheduleStep(stIdx, barIdx, t, sixteenth) {
const chordDeg = genome.chordDegs[Math.floor(barIdx / 2) % genome.chordDegs.length];
const ts = t + ((stIdx % 2 === 1) ? sixteenth * genome.swing : 0);
if (stIdx === 0 && barIdx % 2 === 0) {
trigPadChord(ts, chordDeg, sixteenth * genome.steps * 1.9);
if (vocalEng && vocalEng.isEnabled()) vocalEng.singNote(degreeToMidi(genome, chordDeg + 2, 1));
}
if (barIdx >= 1 || energy > 0.55) {
if (genome.kickPat[stIdx]) trigKick(ts, 0.78 + energy * 0.22);
if (genome.snarePat[stIdx] && (energy > 0.25 || barIdx >= 2)) trigSnare(ts, 0.68 + energy * 0.28);
if (genome.hatPat[stIdx]) trigHat(ts, (stIdx % 2 === 0 ? 0.8 : 0.45) * (0.6 + energy * 0.35), (stIdx % 2 === 0 ? -0.35 : 0.35));
}
if (genome.kickPat[stIdx] || (genome.percPat[stIdx] && energy > 0.4)) {
trigBass(ts, degreeToMidi(genome, chordDeg + (stIdx % 4 === 2 ? 4 : 0), 0), sixteenth * 2.3, 0.72 + energy * 0.24);
}
if (genome.arpPat[stIdx]) {
const mDeg = chordDeg + genome.motif[(stIdx + barIdx) % genome.motif.length];
trigSynth(ts, degreeToMidi(genome, mDeg, turbo > 0.35 ? 1 : 0), sixteenth * 2.1, 0.68 + energy * 0.26, Math.sin(stIdx * 0.9) * 0.52);
}
}
function tick() {
if (!running || paused || !enabled || !ac || ac.state !== "running") return;
const effBpm = Math.min(176, genome.bpm + (level - 1) * 3 + turbo * 9);
const sixteenth = (60 / effBpm) / 4;
if (nextTime < ac.currentTime - 0.2 || nextTime > ac.currentTime + 1.5) nextTime = ac.currentTime + 0.04;
while (nextTime < ac.currentTime + 0.12) {
scheduleStep(step, bar, nextTime, sixteenth);
nextTime += Math.max(0.04, sixteenth);
step++; if (step >= genome.steps) { step = 0; bar++; }
}
}
return {
getGenome: () => genome, ensureAudio: ensure, getAudioCtx: () => ac, getMasterNode: () => masterGain,
getAnalyser: () => analyser, getStream: () => mediaDest ? mediaDest.stream : null, isEnabled: () => enabled,
start() {
if (!ensure()) return false;
running = true; paused = false; step = 0; bar = 0; nextTime = ac.currentTime + 0.04;
if (masterGain) masterGain.gain.setTargetAtTime(enabled ? 0.82 : 0.0001, ac.currentTime, 0.04);
clearInterval(timer); timer = setInterval(tick, 24);
return true;
},
setPaused(p) {
paused = !!p;
if (ac && masterGain) masterGain.gain.setTargetAtTime((!paused && enabled) ? 0.82 : 0.0001, ac.currentTime, 0.025);
if (!paused && ac) nextTime = ac.currentTime + 0.04;
},
stop() { running = false; paused = false; clearInterval(timer); if (ac && masterGain) masterGain.gain.setTargetAtTime(0.0001, ac.currentTime, 0.06); },
setEnabled(on) { enabled = !!on; if (enabled) ensure(); if (ac && masterGain) masterGain.gain.setTargetAtTime((enabled && !paused) ? 0.82 : 0.0001, ac.currentTime, 0.04); return enabled; },
setVocals(on) { if (ensure() && vocalEng) return vocalEng.setEnabled(!!on); return false; },
setEnergy(v) { energy = Math.max(0, Math.min(1, v)); },
setTurbo(v) { turbo = Math.max(0, Math.min(1, v)); if (ac && masterFilter) masterFilter.frequency.setTargetAtTime(9500 + turbo * 2600, ac.currentTime, 0.08); },
setLevel(lv) { level = Math.max(1, lv || 1); },
reroll() { genome = createMusicGenome(scope); bar = 0; step = 0; return genome; },
playPickup(combo, normX) { if (!enabled || paused || !ensure()) return; trigSynth(ac.currentTime, degreeToMidi(genome, combo % genome.mode.iv.length, 1), 0.40, 1.0, ((normX || 0.5) - 0.5) * 1.5); },
playGraze(normX) { if (!enabled || paused || !ensure()) return; trigSynth(ac.currentTime, degreeToMidi(genome, 4, 1), 0.22, 0.8, ((normX || 0.5) - 0.5) * 1.4); },
playBurst() { if (!enabled || paused || !ensure()) return; const t = ac.currentTime; [0,2,4,6].forEach((d,i) => trigSynth(t + i * 0.03, degreeToMidi(genome, d, 1), 0.68, 0.9, (i - 1.5) * 0.4)); trigKick(t, 0.95); },
playLevelUp() { if (!enabled || paused || !ensure()) return; const t = ac.currentTime; [0,2,4,5,7].forEach((d,i) => trigSynth(t + i * 0.05, degreeToMidi(genome, d, 1), 0.78, 0.88, (i - 2) * 0.35)); },
playHit() { if (!enabled || paused || !ensure()) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = "sine"; o.frequency.setValueAtTime(138, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.32); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.28, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.36); o.connect(g).connect(sumBus); o.start(t); o.stop(t + 0.38); },
getBands() {
if (!analyser || !enabled || paused) return { sub: 0.14, mid: 0.14, air: 0.10 };
analyser.getByteFrequencyData(freqData);
let s = 0, m = 0, a = 0; for (let i = 0; i < 8; i++) s += freqData[i]; for (let i = 8; i < 40; i++) m += freqData[i]; for (let i = 40; i < 96; i++) a += freqData[i];
return { sub: s / (8 * 255), mid: m / (32 * 255), air: a / (56 * 255) };
}
};
}
const PILLARS = [
{ label:"01 Safe Acoustics", title:"Studio Pitch Guardrails & Warm Mastering (v0.051)", body:"Clamps extreme sub-rumble (<44 Hz) and piercing highs (>1.38 kHz) automatically, paired with a 38 Hz Butterworth HPF, -2.5 dB de-harsh presence shelf, 11.5 kHz analog air LPF, and -2.2 dBFS limiter.", spec:"38 Hz HPF · De-Harsh 3.1kHz · Safe Pitch Clamp" },
{ label:"02 Natural Vocals", title:"Genre-Adaptive 4-Formant Vocal Synthesis", body:"Synthesizes natural genre-relative vocal phrasing (Soul, Cathedral Choir, Liquid DnB, Chamber Hum, Jazz, Guofeng Falsetto, Mor Lam Chant, Memphis Phonk) with parallel F1–F4 formants, soft breath, and organic vibrato.", spec:"4-Formant Tract · Breath Aspiration · Delayed Vibrato" },
{ label:"03 12×10 Variety", title:"Zero-Bias 12 Modes × 10 Rhythms (78–174 BPM)", body:"3-step anti-repeat cryptographic memory across 12 musical modes, 12 chromatic keys, 10 Euclidean rhythm archetypes, and 6 warm timbres.", spec:"12 Modes · 10 Rhythms · PRIOVEX_RNG" },
{ label:"04 Instant Pause", title:"Click-Free Pause, Shuffle & Mobile Auto-Resume", body:"Zero-click setTargetAtTime audio pausing, instant shuffle randomization, and automatic Safari/Chrome 'interrupted' AudioContext recovery.", spec:"Click-Free Pause · Mobile Auto-Resume" }
];
let bd = null, raf = null, lastMs = 0, t = 0, ap = 0, sampleGenome = null;
function renderP() { const p = PILLARS[ap]; bd.querySelectorAll(".vx-p-btn").forEach((b, i) => b.classList.toggle("active", i === ap)); bd.querySelector("#vxDetailBox").innerHTML = `<strong>${p.title}</strong><p>${p.body}</p><span class="vx-spec-tag">${p.spec}</span>`; }
function syncSampleGenome() { if (!bd || !sampleGenome) return; bd.querySelector("#vxSeedReadout").textContent = `${sampleGenome.rootName} ${sampleGenome.mode.name} · ${sampleGenome.rhythm.name} (${sampleGenome.bpm} BPM)`; }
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
bd.innerHTML = `<div class="vx-card"><div class="vx-stage-wrap"><canvas id="vxBannerCanvas"></canvas><div class="vx-stage-hud"><div class="vx-top-row"><span class="vx-chip">PRIOVEX AUDIO ENGINE · v${ENGINE_VERSION}</span><button type="button" class="vx-close" id="vxCloseBtn">✕ Close</button></div><div class="vx-title-row"><h3>VEXORA&trade; <small style="font-size:12px;">v${ENGINE_VERSION}</small></h3><span class="vx-seed-readout" id="vxSeedReadout"></span></div></div></div><div class="vx-body"><p class="vx-lead"><strong style="color:#fff;">PRIOVEX VEXORA&trade; v${ENGINE_VERSION}</strong> delivers studio-quality safe-pitch mastering, natural genre-adaptive vocal synthesis, 12 modes × 10 Euclidean rhythms, and instant pause/shuffle control.</p><div class="vx-pillars-bar">${PILLARS.map((p, i) => `<button type="button" class="vx-p-btn${i===0?" active":""}" data-vxp="${i}">${p.label}</button>`).join("")}</div><div class="vx-detail-box" id="vxDetailBox"></div><div class="vx-foot-actions"><button type="button" class="vx-roll-btn" id="vxRollSeedBtn">&#127922; Shuffle Sample Mix</button><a href="./apps.html" class="vx-launch-btn">Explore All Apps &rarr;</a></div><div class="vx-ip-line">VEXORA&trade; v${ENGINE_VERSION} is proprietary audio technology of PRIOVEX&trade; / PRIOVEX | LABS&trade;.</div></div></div>`;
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
return { version: ENGINE_VERSION, MODES, RHYTHMS, TIMBRES, VOCAL_STYLES, clampFreq, clampMidi, midiToFreq, euclidean, createMusicGenome, degreeToMidi, createVocalEngine, createSession, openInfo };
})();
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
{ id:"tunnel", name:"3D Warp Tunnel" }, { id:"lissajous", name:"Lissajous Knot" },
{ id:"phyllotaxis", name:"Phyllotaxis Galaxy" }, { id:"chladni", name:"Chladni Plate" },
{ id:"catenary", name:"Catenary Harp" }, { id:"mandala", name:"Sacred Mandala" },
{ id:"orbital", name:"Gyroscopic Rings" }, { id:"grid", name:"Hyperbolic Grid" },
{ id:"ribbons", name:"Flow Ribbons" }, { id:"lattice", name:"Prism Lattice" }
];
function mulberry32(a) { let t = a >>> 0; return () => { t = (t + 0x6D2B79F5) >>> 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
function hexRgb(hex) { const cl = String(hex || "#38bdf8").replace("#", ""), n = parseInt(cl.length === 3 ? cl.split("").map((c) => c + c).join("") : cl, 16) || 0x38bdf8; return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }; }
function rgbaHex(hex, a) { const { r, g, b } = hexRgb(hex); return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a)).toFixed(3)})`; }
function createStarfield(count) {
const n = count || 180, stars = [];
for (let i = 0; i < n; i++) {
const ang = Math.random() * Math.PI * 2, rad = 0.08 + Math.pow(Math.random(), 0.7) * 1.45;
stars.push({ x: Math.cos(ang) * rad, y: Math.sin(ang) * rad, z: 0.05 + Math.random() * 1.0, pz: 1.0, r: 0.7 + Math.random() * 1.8, ci: i % 3 });
}
return stars;
}
function renderStarryDust(ctx, W, H, dt, turbo, pal, stars, cx, cy) {
if (!ctx || !stars || !stars.length) return;
const ox = typeof cx === "number" ? cx : W * 0.5, oy = typeof cy === "number" ? cy : H * 0.5;
const fov = Math.min(W, H) * (0.72 + turbo * 0.24), cols = [pal.p1 || "#38bdf8", pal.p2 || "#c084fc", pal.p3 || "#fde68a"];
const zSpd = (0.16 + turbo * 1.48) * Math.min(0.05, dt || 0.016);
const activeN = Math.min(stars.length, Math.floor(stars.length * (0.42 + turbo * 0.58)));
ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";
for (let i = 0; i < activeN; i++) {
const s = stars[i]; s.pz = s.z; s.z -= zSpd * (0.75 + (i % 5) * 0.14);
if (s.z <= 0.03) { const a = Math.random() * Math.PI * 2, rad = 0.10 + Math.random() * 1.35; s.x = Math.cos(a) * rad; s.y = Math.sin(a) * rad; s.z = 1.0; continue; }
const sx = ox + (s.x / s.z) * fov, sy = oy + (s.y / s.z) * fov;
if (sx < -40 || sx > W + 40 || sy < -40 || sy > H + 40) continue;
const da = Math.min(1, (1 - s.z) * 1.35), col = cols[s.ci];
if (turbo > 0.12) {
const sz = Math.min(1.0, s.z + zSpd * (2.2 + turbo * 4.5));
ctx.strokeStyle = col; ctx.globalAlpha = da * (0.42 + turbo * 0.55); ctx.lineWidth = Math.max(0.9, s.r * (1.2 - s.z * 0.7) * (1 + turbo * 0.6));
ctx.beginPath(); ctx.moveTo(ox + (s.x / sz) * fov, oy + (s.y / sz) * fov); ctx.lineTo(sx, sy); ctx.stroke();
}
ctx.fillStyle = (turbo > 0.5 && i % 3 === 0) ? "#fff" : col; ctx.globalAlpha = da * (0.55 + turbo * 0.45);
ctx.beginPath(); ctx.arc(sx, sy, Math.max(0.7, s.r * (1.35 - s.z * 0.8)), 0, Math.PI * 2); ctx.fill();
}
ctx.restore();
}
function createSeed(seedInt) {
const num = typeof seedInt === "number" ? (seedInt >>> 0) : window.PRIOVEX_RNG.u32(), rand = mulberry32(num);
const world = typeof seedInt === "number" ? WORLDS[Math.floor(rand() * WORLDS.length)] : window.PRIOVEX_RNG.pickItem(WORLDS, "lx_world");
const atmosphere = typeof seedInt === "number" ? ATMOSPHERES[Math.floor(rand() * ATMOSPHERES.length)] : window.PRIOVEX_RNG.pickItem(ATMOSPHERES, "lx_atmos");
const geometry = typeof seedInt === "number" ? GEOMETRIES[Math.floor(rand() * GEOMETRIES.length)] : window.PRIOVEX_RNG.pickItem(GEOMETRIES, "lx_geom");
const symmetry = [6,8,10,12,14][Math.floor(rand() * 5)], ratio = [[2,3],[3,4],[3,5],[4,5],[5,6]][Math.floor(rand() * 5)];
const particles = [];
for (let i = 0; i < 68; i++) particles.push({ x: rand(), y: rand(), r: 1.0 + rand() * 2.1, ph: rand() * 6.28, vx: (rand() - 0.5) * 0.0005, vy: -0.0002 - rand() * 0.0005, ci: i % 3 });
return {
version: ENGINE_VERSION, num, hash: "W" + (num & 0xFFFF).toString(16).toUpperCase().padStart(4, "0"),
harmony: world.name, harmonyId: world.id, atmosphere: atmosphere.name, atmosphereId: atmosphere.id,
geometry: geometry.name, geometryId: geometry.id, symmetry, ratioA: ratio[0], ratioB: ratio[1],
chladniN: 2 + Math.floor(rand() * 4), chladniM: 3 + Math.floor(rand() * 4), rayTilt: (rand() - 0.5) * 0.45,
ringCount: 5 + Math.floor(rand() * 4), spinDir: rand() > 0.5 ? 1 : -1, flowFreq: 0.7 + rand() * 0.6,
palette: { bg1: world.bg1, bg2: world.bg2, p1: world.p1, p2: world.p2, p3: world.p3 }, particles
};
}
function createStudioVariation(appId) {
const seed = createSeed(), rand = mulberry32(seed.num ^ 0x9E3779B9), pal = seed.palette;
const c1 = hexRgb(pal.p1), c2 = hexRgb(pal.p2), c3 = hexRgb(pal.p3);
if (appId === "sunken-nave") return { hash: seed.hash, label: seed.harmony, c1, c2, c3, rayCount: 4 + Math.floor(rand() * 4), roseSpokes: [8,10,12,16][Math.floor(rand()*4)], raySway: 18 + rand() * 26, spinSign: seed.spinDir };
if (appId === "night-current") return { hash: seed.hash, label: seed.harmony, c1, c2, skyBot: pal.bg1, rainTilt: 2.0 + rand() * 2.6, beaconOrbit: 0.22 + rand() * 0.1 };
return { hash: seed.hash, label: seed.harmony, c1, c2, ribCount: 8 + Math.floor(rand() * 5), swayAmp: 16 + rand() * 18, ringCount: 3 + Math.floor(rand() * 2), palette: pal };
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
ctx.save(); ctx.globalCompositeOperation = "lighter";
for (let b = 0; b < 3; b++) {
const bx = cx + Math.cos(t * 0.26 + b * 2.1) * W * 0.24, by = cy + Math.sin(t * 0.22 + b * 1.7) * H * 0.20, br = minD * (0.36 + sub * 0.15);
const ng = ctx.createRadialGradient(bx, by, 4, bx, by, br); ng.addColorStop(0, rgbaHex(cols[b], 0.22 + bass * 0.12)); ng.addColorStop(1, "rgba(0,0,0,0)");
ctx.fillStyle = ng; ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
}
ctx.restore();
const rad = minD * (0.31 + sub * 0.09), gid = seed.geometryId;
if (gid === "tunnel") {
const sides = seed.symmetry >= 10 ? 8 : 6;
for (let i = 0; i < 9; i++) {
const p = ((i / 9 + t * 0.16) % 1), rr = 14 + Math.pow(p, 1.8) * Math.max(W, H) * 0.55, rot = t * 0.2 * seed.spinDir + p * 0.6;
ctx.beginPath(); for (let s = 0; s <= sides; s++) { const ang = (s / sides) * Math.PI * 2 + rot; const x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr; s === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
strokeGlow(cols[i % 3], 1.2 + p * 2.0, (1 - Math.abs(p - 0.55) * 1.4) * 0.85);
}
} else if (gid === "lissajous") {
for (let k = 0; k < 3; k++) {
ctx.beginPath(); const phase = t * (0.65 + k * 0.14) * seed.spinDir + k * 0.8, rs = rad * (0.76 + k * 0.14);
for (let i = 0; i <= 120; i++) { const u = (i / 120) * Math.PI * 2, bv = bins ? bins[i % bins.length] : 0.14, rr = rs * (1 + bv * 0.25); const x = cx + Math.sin(u * seed.ratioA + phase) * rr * 1.12, y = cy + Math.sin(u * seed.ratioB - phase * 0.7) * rr * 0.82; i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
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
for (let i = 0; i <= 84; i++) { const a = (i / 84) * Math.PI * 2, nodal = Math.cos(a * seed.chladniN + t * 0.6 * seed.spinDir) * Math.cos(a * seed.chladniM - t * 0.45), rr = baseR + nodal * (14 + mid * 32); i === 0 ? ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
ctx.closePath(); strokeGlow(cols[r % 3], 1.5, 0.78 - r * 0.08);
}
} else if (gid === "catenary" || gid === "ribbons") {
for (let s = 0; s < 7; s++) {
const y0 = H * (0.18 + (s / 6) * 0.64); ctx.beginPath();
for (let x = 0; x <= W; x += 12) { const nx = x / W, env = Math.sin(nx * Math.PI), y = y0 + Math.sin(nx * (5 + s) + t * (1.0 + s * 0.16)) * (18 + mid * 44) * env; x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
strokeGlow(cols[s % 3], 1.6, 0.76 - (s / 6) * 0.14);
}
} else if (gid === "mandala" || gid === "lattice") {
const folds = seed.symmetry; ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.18 * seed.spinDir);
for (let f = 0; f < folds; f++) { ctx.save(); ctx.rotate((f / folds) * Math.PI * 2); ctx.beginPath(); ctx.moveTo(0, 0); for (let i = 1; i <= 14; i++) { const fr = i / 14; ctx.lineTo(fr * rad * 1.25, Math.sin(fr * 6 + t * 1.6) * (16 + mid * 34)); } strokeGlow(cols[f % 3], 1.4, 0.74); ctx.restore(); }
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
{ label:"01 12 Worlds", title:"Zero-Bias 12-World Color Grammar (v0.051)", body:"Full 360° dark-luxury spectrum across 12 curated palettes with 3-step anti-repeat cryptographic memory.", spec:"12 Color Worlds · PRIOVEX_RNG Anti-Repeat" },
{ label:"02 10 Geometries", title:"10 Procedural 60fps Visual Engines", body:"Composes 3D Warp Tunnels, Lissajous Knots, Phyllotaxis Galaxies, Chladni Plates, Catenary Harps, Sacred Mandalas, Gyroscopic Rings, Hyperbolic Grids, Flow Ribbons, and Prism Lattices.", spec:"10 Geometries × 4 Atmospheres" },
{ label:"03 Smooth Physics", title:"Fixed-Step Spring Physics & Starry Dust", body:"Silky spring-damper motion, coalesced max-sensitivity touch input, haptic pulse integration, and 3D Starry Dust acceleration.", spec:"Fixed-Step Springs · Max Touch · Haptics" },
{ label:"04 60fps Clean GPU", title:"Zero-Lag Rendering Discipline", body:"Zero ctx.filter, zero backdrop-filter blur over canvases, zero per-frame shadowBlur, capped 1.5x DPR, and off-screen IntersectionObserver throttling.", spec:"60fps Capped DPR · 0% Idle CPU" }
];
let modal = null, rafId = null, lastMs = 0, animT = 0, ap = 0, pSeed = null, demoStars = createStarfield(90);
function syncDna() { if (!modal || !pSeed) return; modal.querySelector("#lxSeedHash").textContent = pSeed.harmony; modal.querySelector("#lxDnaStrip").innerHTML = `<span class="lx-dna-chip">World: ${pSeed.harmony}</span><span class="lx-dna-chip">Field: ${pSeed.atmosphere}</span><span class="lx-dna-chip">Core: ${pSeed.geometry}</span><span class="lx-dna-chip">${pSeed.symmetry}-Fold</span>`; }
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
modal.innerHTML = `<div class="vx-card" style="border-color:rgba(192,132,252,0.48);"><div class="vx-stage-wrap" style="height:140px;border-bottom-color:rgba(192,132,252,0.28);"><canvas id="lxPreviewCanvas"></canvas><div class="vx-stage-hud"><div class="vx-top-row"><span class="vx-chip" style="border-color:rgba(192,132,252,0.45);color:#e9d5ff;">ALGORITHMIC VISUAL ENGINE · v${ENGINE_VERSION}</span><button type="button" class="vx-close" id="lxCloseBtn">✕ Close</button></div><div class="vx-title-row"><h3 style="background:linear-gradient(90deg,#fdf2f8 0%,#f472b6 36%,#c084fc 68%,#38bdf8 100%);-webkit-background-clip:text;background-clip:text;color:transparent;">LUMAVEX&trade; <small style="font-size:12px;">v${ENGINE_VERSION}</small></h3><span class="vx-seed-readout" id="lxSeedHash" style="color:#e9d5ff;"></span></div></div></div><div class="vx-body"><p class="vx-lead"><strong style="color:#fff;">PRIOVEX LUMAVEX&trade; v${ENGINE_VERSION}</strong> pairs 12 color worlds, 10 60fps geometry engines, smooth spring physics, and hyperspace Starry Dust.</p><div class="lx-dna-strip" id="lxDnaStrip"></div><div class="vx-pillars-bar">${PILLARS.map((p, i) => `<button type="button" class="vx-p-btn${i===0?" active":""}" data-lxp="${i}">${p.label}</button>`).join("")}</div><div class="vx-detail-box" id="lxDetailBox" style="border-color:rgba(192,132,252,0.24);"></div><div class="vx-foot-actions"><button type="button" class="vx-roll-btn" id="lxMutateBtn" style="border-color:rgba(192,132,252,0.6);background:rgba(192,132,252,0.16);color:#f3e8ff;">&#127922; Shuffle Live Visuals</button><a href="./apps.html" class="vx-launch-btn" style="background:linear-gradient(135deg,#c084fc,#38bdf8);">Explore All Apps &rarr;</a></div><div class="vx-ip-line">LUMAVEX&trade; v${ENGINE_VERSION} is proprietary visual technology of PRIOVEX&trade; / PRIOVEX | LABS&trade;.</div></div></div>`;
document.body.appendChild(modal);
const close = () => { modal.classList.remove("open"); if (rafId) { cancelAnimationFrame(rafId); rafId = null; } };
modal.querySelector("#lxCloseBtn").addEventListener("click", close);
modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
modal.querySelector("#lxMutateBtn").addEventListener("click", () => { pSeed = createSeed(); syncDna(); window.PRIOVEX_HAPTICS.trigger("shuffle"); });
modal.querySelectorAll(".vx-p-btn").forEach((b) => b.addEventListener("click", () => { ap = Number(b.dataset.lxp) || 0; renderP(); }));
window.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) close(); });
}
if (typeof pIdx === "number") ap = pIdx;
pSeed = createSeed(); syncDna(); renderP(); modal.classList.add("open");
if (!rafId) rafId = requestAnimationFrame(draw);
}
return { version: ENGINE_VERSION, WORLDS, GEOMETRIES, createSeed, createStudioVariation, createStarfield, renderStarryDust, render, openInfo };
})();
function attachLiveCardPreview(canvas, theme, accent, accent2) {
if (!canvas) return;
const ctx = canvas.getContext("2d", { alpha: false });
let visible = false, rafId = null, lastMs = 0, t = Math.random() * 12, cw = 280, ch = 134;
const miniStars = (theme === "aether" || theme === "guofeng") ? window.PRIOVEX_LUMAVEX.createStarfield(48) : null;
function fit() { const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return; cw = r.width; ch = r.height; const dpr = Math.min(window.devicePixelRatio || 1, 1.25); canvas.width = Math.floor(cw * dpr); canvas.height = Math.floor(ch * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
function draw(now) {
if (!visible || document.hidden) { rafId = null; return; }
rafId = requestAnimationFrame(draw); if (now - lastMs < 33) return; lastMs = now; t += 0.03;
const w = cw, h = ch, cx = w * 0.5, cy = h * 0.5, col1 = accent || "#38bdf8", col2 = accent2 || "#c084fc";
const bg = ctx.createRadialGradient(cx, cy, 6, cx, cy, w * 0.72);
const bgTop = theme === "spruce" ? "#5c2f0e" : (theme === "mushroom" ? "#102826" : (theme === "guofeng" ? "#1d1410" : (theme === "siam" ? "#261224" : (theme === "phonk" ? "#240a1e" : (theme === "nullspace" ? "#1b0d30" : "#0b1a36")))));
bg.addColorStop(0, bgTop); bg.addColorStop(1, "#04060e"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
if (theme === "mushroom") {
ctx.fillStyle = "#0e5144"; ctx.beginPath(); ctx.arc(w * 0.25, h, w * 0.35, Math.PI, 0); ctx.arc(w * 0.78, h, w * 0.32, Math.PI, 0); ctx.fill();
ctx.fillStyle = "#f59e0b"; ctx.fillRect(cx - 12, h * 0.24 + Math.sin(t * 2) * 3, 24, 24);
ctx.fillStyle = "#451a03"; ctx.font = "900 15px monospace"; ctx.textAlign = "center"; ctx.fillText("?", cx, h * 0.24 + 17 + Math.sin(t * 2) * 3);
[0.24, 0.5, 0.76].forEach((nx, idx) => {
const mx = w * nx, my = h * 0.86, sq = 1 + Math.sin(t * 3 + idx) * 0.08;
ctx.fillStyle = "#fef3c7"; ctx.fillRect(mx - 6, my - 22 * sq, 12, 22 * sq);
ctx.fillStyle = idx === 1 ? "#00f5d4" : (idx === 0 ? "#f43f5e" : "#10b981");
ctx.beginPath(); ctx.arc(mx, my - 22 * sq, 18, Math.PI, 0); ctx.fill();
});
return;
}
if (theme === "guofeng") {
window.PRIOVEX_LUMAVEX.renderStarryDust(ctx, w, h, 0.03, 0.25, { p1: "#e5b96f", p2: "#4fd1a5", p3: "#d93829" }, miniStars, cx, cy * 0.7);
ctx.fillStyle = "rgba(229,185,111,0.85)"; ctx.beginPath(); ctx.arc(cx, h * 0.34, 16, 0, Math.PI * 2); ctx.fill();
ctx.strokeStyle = "rgba(229,185,111,0.55)"; ctx.lineWidth = 1.6;
for (let m = 0; m < 3; m++) { ctx.beginPath(); for (let x = 0; x <= w; x += 8) { const y = h * (0.64 + m * 0.12) - Math.sin((x / w) * 6 + m * 2 + t * 0.2) * 16; x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
return;
}
if (theme === "siam") {
ctx.fillStyle = "#ff8c00"; ctx.fillRect(w * 0.15, h * 0.22, w * 0.7, 4);
ctx.fillStyle = "#19e68c"; ctx.fillRect(w * 0.15, h * 0.28, w * 0.7, 4);
ctx.fillStyle = "#ff3b4e"; ctx.fillRect(w * 0.15, h * 0.34, w * 0.7, 4);
ctx.strokeStyle = "#00f0ff"; ctx.lineWidth = 1.6;
for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(cx + i * 10, h * 0.45); ctx.lineTo(cx + i * w * 0.35, h); ctx.stroke(); }
ctx.strokeStyle = "#ffb800"; ctx.beginPath(); ctx.arc(cx, h * 0.72, 16 + Math.sin(t * 5) * 4, 0, Math.PI * 2); ctx.stroke();
return;
}
if (theme === "phonk") {
ctx.save(); ctx.globalCompositeOperation = "lighter";
for (let i = 0; i < 6; i++) {
const p = ((i / 6 + t * 0.22) % 1), y = h * 0.46 + Math.pow(p, 1.9) * h * 0.54;
ctx.strokeStyle = i % 2 === 0 ? "#ff2a85" : "#00f0ff"; ctx.lineWidth = 1.4;
ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
}
ctx.strokeStyle = "#ff2a85"; ctx.lineWidth = 2;
ctx.beginPath(); ctx.arc(cx, h * 0.42, 22 + Math.sin(t * 6) * 5, 0, Math.PI * 2); ctx.stroke();
ctx.restore();
return;
}
if (theme === "aether") {
window.PRIOVEX_LUMAVEX.renderStarryDust(ctx, w, h, 0.033, 0.75, { p1: "#22d3ee", p2: "#a855f7", p3: "#fde68a" }, miniStars, cx, cy);
ctx.save(); ctx.globalCompositeOperation = "lighter";
for (let i = 0; i < 7; i++) {
const p = ((i / 7 + t * 0.16) % 1), rad = 10 + Math.pow(p, 1.6) * Math.max(w, h) * 0.50;
ctx.strokeStyle = i % 2 === 0 ? "#22d3ee" : "#a855f7"; ctx.globalAlpha = (1 - p) * 0.85; ctx.lineWidth = 1.5 + p * 2;
ctx.beginPath(); for (let s = 0; s <= 6; s++) { const a = (s / 6) * Math.PI * 2 + t * 0.35 + p * 0.4; const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad * 0.76; s === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
}
ctx.fillStyle = "#fff"; ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.moveTo(cx, cy + 12); ctx.lineTo(cx + 10, cy + 22); ctx.lineTo(cx, cy + 18); ctx.lineTo(cx - 10, cy + 22); ctx.closePath(); ctx.fill();
ctx.restore();
return;
}
ctx.save(); ctx.globalCompositeOperation = "lighter";
if (theme === "nullspace") {
ctx.strokeStyle = "rgba(168,85,247,0.34)"; ctx.lineWidth = 1.2;
for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.arc(cx, cy, i * 20, 0, Math.PI * 2); ctx.stroke(); }
for (let k = 0; k < 6; k++) { const a = t * (0.9 + k * 0.15) + k * 1.05, rr = 20 + (k % 3) * 22; ctx.fillStyle = k % 2 === 0 ? "#38bdf8" : "#f5a642"; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rr * 1.4, cy + Math.sin(a) * rr * 0.72, 3.4, 0, Math.PI * 2); ctx.fill(); }
ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
} else if (theme === "pulsedrift") {
for (let r = 0; r < 3; r++) { ctx.strokeStyle = r % 2 === 0 ? "rgba(56,189,248,0.36)" : "rgba(192,132,252,0.32)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, cy, 28 + r * 24, 15 + r * 12, t * 0.25 * (r % 2 ? -1 : 1), 0, Math.PI * 2); ctx.stroke(); }
const px = cx + Math.cos(t * 1.4) * (w * 0.22), py = cy + Math.sin(t * 2.1) * (h * 0.24); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
} else if (theme === "cathedral") {
for (let i = 0; i < 6; i++) { const z = ((i / 6 - t * 0.08) % 1 + 1) % 1, p = Math.pow(1 - z, 2.0), hw = 16 + p * w * 0.5; ctx.strokeStyle = `rgba(56,189,248,${(0.18 + p * 0.72).toFixed(2)})`; ctx.lineWidth = 1.2 + p * 1.8; ctx.beginPath(); ctx.moveTo(cx - hw, h); ctx.lineTo(cx - hw, cy - p * h * 0.16); ctx.quadraticCurveTo(cx, cy - 28 - p * h * 0.4, cx + hw, cy - p * h * 0.16); ctx.lineTo(cx + hw, h); ctx.stroke(); }
} else if (theme === "highway") {
const hy = h * 0.44; [-2,-1,0,1,2].forEach((off, idx) => { ctx.beginPath(); ctx.moveTo(cx + off * 4, hy); ctx.lineTo(cx + off * w * 0.36, h); ctx.strokeStyle = (idx === 0 || idx === 4) ? "rgba(255,146,43,0.65)" : "rgba(34,230,255,0.52)"; ctx.lineWidth = 1.4; ctx.stroke(); });
} else if (theme === "spruce") {
for (let s = 0; s < 4; s++) { const sx = cx + (s - 1.5) * 16; ctx.beginPath(); for (let y = 0; y <= h; y += 8) { const yn = y / h, disp = Math.sin(yn * Math.PI * (2 + s) + t * (8 + s * 2)) * 5 * Math.sin(yn * Math.PI); y === 0 ? ctx.moveTo(sx + disp, y) : ctx.lineTo(sx + disp, y); } ctx.strokeStyle = "#ffe8bc"; ctx.lineWidth = 1.6 - s * 0.2; ctx.stroke(); }
} else {
for (let l = 0; l < 5; l++) { ctx.beginPath(); for (let x = 0; x <= w; x += 8) { const nx = x / w, y = h * (0.24 + l * 0.13) + Math.sin(nx * (6 + l * 2) + t * (1.2 + l * 0.22)) * 16 * Math.sin(nx * Math.PI); x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.strokeStyle = l % 2 === 0 ? col1 : col2; ctx.lineWidth = l === 0 ? 2.0 : 1.3; ctx.stroke(); }
}
ctx.restore();
}
if ("IntersectionObserver" in window) { new IntersectionObserver((es) => { visible = !!(es[0] && es[0].isIntersecting); if (visible) { fit(); if (!rafId) rafId = requestAnimationFrame(draw); } }, { threshold: 0.04 }).observe(canvas); }
else { visible = true; fit(); rafId = requestAnimationFrame(draw); }
document.addEventListener("visibilitychange", () => { if (!document.hidden && visible && !rafId) rafId = requestAnimationFrame(draw); });
}
window.PRIOVEX_PREVIEW = { attach: attachLiveCardPreview };
async function loadRegistry() { try { const r = await fetch(BASE + "/apps-registry.json", { cache: "no-cache" }); if (r.ok) { const d = await r.json(); if (d && Array.isArray(d.apps)) return d; } } catch (e) {} return FALLBACK_REGISTRY; }
function toggleFullscreen(el) { const doc = document, target = el || doc.documentElement; if (!doc.fullscreenElement && !doc.webkitFullscreenElement) { if (target.requestFullscreen) target.requestFullscreen().catch(() => {}); else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen(); } else { if (doc.exitFullscreen) doc.exitFullscreen().catch(() => {}); else if (doc.webkitExitFullscreen) doc.webkitExitFullscreen(); } }
function createTutorialController(appMeta) {
const steps = (appMeta && Array.isArray(appMeta.tutorial) && appMeta.tutorial.length) ? appMeta.tutorial : [{ title: (appMeta && appMeta.title) || "PRIOVEX | LABS", body: "Touch or interact directly with the stage. Use Shuffle anytime to randomize sound and visuals." }];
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
window.PRIOVEX_HAPTICS.trigger(kind || "light");
if (!_tacAudioOn) return;
try { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; if (!_tacCtx) _tacCtx = new AC(); if (_tacCtx.state === "suspended" || _tacCtx.state === "interrupted") _tacCtx.resume(); const now = _tacCtx.currentTime, o = _tacCtx.createOscillator(), g = _tacCtx.createGain(); o.type = "sine"; o.frequency.setValueAtTime(kind === "heavy" ? 118 : 165, now); o.frequency.exponentialRampToValueAtTime(56, now + 0.04); g.gain.setValueAtTime(0.045, now); g.gain.exponentialRampToValueAtTime(0.0008, now + 0.045); o.connect(g).connect(_tacCtx.destination); o.start(now); o.stop(now + 0.05); } catch (e) {}
}
function openLegalModal() {
let modal = document.getElementById("pvxLegalBackdrop");
if (!modal) {
modal = document.createElement("div"); modal.id = "pvxLegalBackdrop"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
modal.style.cssText = "position:fixed;inset:0;z-index:100001;background:rgba(2,6,14,0.88);display:flex;align-items:center;justify-content:center;padding:18px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;";
modal.innerHTML = `<div style="width:min(540px,100%);max-height:85vh;overflow-y:auto;background:linear-gradient(155deg,#0d1628 0%,#060b16 100%);border:1px solid rgba(56,189,248,0.34);border-radius:18px;padding:22px;color:#e6f3ff;box-shadow:0 24px 64px rgba(0,0,0,0.75);"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;"><strong style="font-size:0.95rem;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;">Legal, Intellectual Property &amp; Disclaimers</strong><button type="button" id="pvxLegalClose" style="background:rgba(15,23,42,0.9);border:1px solid rgba(148,163,184,0.28);color:#e2e8f0;border-radius:999px;padding:5px 12px;font-size:0.78rem;font-weight:700;cursor:pointer;">✕ Close</button></div><div style="font-size:0.83rem;line-height:1.62;color:#cbd5e1;display:flex;flex-direction:column;gap:11px;"><p><strong style="color:#f8fafc;">1. Ownership &amp; Copyright:</strong> &copy; 2026 PRIOVEX&trade; / PRIOVEX | LABS&trade;. All rights reserved worldwide. VEXORA&trade; v${ENGINE_VERSION}, LUMAVEX&trade; v${ENGINE_VERSION}, Mushroom Kingdom, Guofeng Portal, Siam Voltage, PrioPhonk, Aether, Nullspace, Pulse Drift, Velvet Voltage, The Sunken Nave, Night Current, Inside the Spruce, and all source code remain exclusive property of PRIOVEX.</p><p><strong style="color:#f8fafc;">2. Safety &amp; Non-Advisory:</strong> Use comfortable listening volume and stop if you experience light sensitivity. Financial tools at markets.priovex.app are strictly informational. See <a href="./privacy.html" style="color:#38bdf8;text-decoration:underline;">Privacy Policy</a>.</p></div></div>`;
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
if (body) body.innerHTML = `<div>FPS: <strong style="color:#22d3ee;">${_fps}</strong></div><div>SITE: <strong style="color:#34d399;">v${CORE_VERSION}</strong></div><div>ENGINES: <strong style="color:#f5a642;">v${ENGINE_VERSION}</strong></div><div>HAPTICS: <strong>${window.PRIOVEX_HAPTICS.isEnabled()?"ON":"OFF"}</strong></div><div>LANG: <strong>${window.PRIOVEX_I18N.getLang().toUpperCase()}</strong></div><div>SCORES: <strong>${window.PRIOVEX_SCORES.getSitewideTotal().toLocaleString()}</strong></div>`;
}
_telRaf = requestAnimationFrame(step);
};
_telRaf = requestAnimationFrame(step);
} else if (_telRaf) { cancelAnimationFrame(_telRaf); _telRaf = null; }
}
window.PRIOVEX_TACTILE = { pulse: tactilePulse, setAudio: (on) => { _tacAudioOn = !!on; return _tacAudioOn; }, isAudioOn: () => _tacAudioOn, openLegal: openLegalModal, toggleTelemetry: toggleTelemetryDrawer };
window.addEventListener("keydown", (e) => { if (e.ctrlKey && e.shiftKey && (e.key === "T" || e.key === "t")) { e.preventDefault(); toggleTelemetryDrawer(); } else if (e.altKey && (e.key === "x" || e.key === "X")) { e.preventDefault(); exitToHub(EXIT_HREF); } });

  // ==========================================================================
  // UNIVERSAL MOBILE QUICK SHEET & NATIVE BOTTOM TAB BAR (v0.14)
  // ==========================================================================
  window.PRIOVEX_MOBILE_SHEET = (function () {
    let bd = null;

    function close() {
      if (bd) bd.classList.remove("open");
    }

    function open(ctxOpts) {
      const opts = ctxOpts || {};
      const isHub = !!opts.isHub;
      const appId = opts.appId || "hub";
      const title = opts.title || "PRIOVEX | LABS";
      const isGame = !!opts.isGame;
      const onGuide = opts.onGuide || null;

      if (!bd) {
        bd = document.createElement("div");
        bd.id = "pvxSheetBackdrop";
        bd.setAttribute("role", "dialog"); bd.setAttribute("aria-modal", "true");
        document.body.appendChild(bd);
        bd.addEventListener("click", (e) => { if (e.target === bd) close(); });
        window.addEventListener("keydown", (e) => { if (e.key === "Escape" && bd.classList.contains("open")) close(); });
      }

      const hapOn = window.PRIOVEX_HAPTICS.isEnabled();
      const sfxOn = window.PRIOVEX_TACTILE && window.PRIOVEX_TACTILE.isAudioOn();
      const isDark = document.documentElement.getAttribute("data-theme") !== "light";

      bd.innerHTML = `
        <div class="pvx-sheet">
          <div class="pvx-sheet-handle" aria-hidden="true"></div>
          <div class="pvx-sheet-hdr">
            <div>
              <strong>${escHtml(title)}</strong>
              <span style="display:block;">PRIOVEX | LABS · v${CORE_VERSION}</span>
            </div>
            <button type="button" class="vx-close" id="pvxShCloseBtn">&#10005; Done</button>
          </div>
          <div class="pvx-sheet-lang-row">
            <span>&#127760; Language</span>
            <span id="pvxSheetLangMount"></span>
          </div>
          <div class="pvx-sheet-grid" id="pvxSheetActions">
            <button type="button" class="pvx-sheet-btn hi" id="pvxMsShare">&#8599; Share</button>
            <button type="button" class="pvx-sheet-btn ${hapOn ? "on" : ""}" data-pvx-haptics="1">${hapOn ? "&#128243; Haptics: ON" : "&#128243; Haptics: OFF"}</button>
            <button type="button" class="pvx-sheet-btn" id="pvxMsFull">&#x26F6; Fullscreen</button>
            ${isHub ? `<button type="button" class="pvx-sheet-btn ${sfxOn ? "on" : ""}" id="pvxMsSfx">${sfxOn ? "&#128266; Click SFX: ON" : "&#128264; Click SFX: OFF"}</button>` : ""}
            ${isHub ? `<button type="button" class="pvx-sheet-btn" id="pvxMsTheme">${isDark ? "&#9788; Light Mode" : "&#9790; Dark Mode"}</button>` : ""}
            ${isHub ? `<button type="button" class="pvx-sheet-btn gold" id="pvxMsRanks">&#127942; Rankings</button>` : ""}
            ${isHub ? `<button type="button" class="pvx-sheet-btn" id="pvxMsLegal">Legal &amp; IP</button>` : ""}
            ${isHub ? `<button type="button" class="pvx-sheet-btn" id="pvxMsTel">Telemetry</button>` : ""}
            ${(!isHub && isGame) ? `<button type="button" class="pvx-sheet-btn gold" id="pvxMsScores">&#127942; High Scores</button>` : ""}
            ${(!isHub && onGuide) ? `<button type="button" class="pvx-sheet-btn" id="pvxMsGuide">? Quick Guide</button>` : ""}
            ${!isHub ? `<button type="button" class="pvx-sheet-btn danger" id="pvxMsExit">&#10005; Exit to ${IS_GAME_FLAT ? "Games" : (IS_PG_FLAT ? "Playground" : "Home")}</button>` : ""}
          </div>
        </div>`;

      const lMount = bd.querySelector("#pvxSheetLangMount");
      if (lMount) lMount.appendChild(window.PRIOVEX_I18N.buildLangSelect());

      bd.querySelector("#pvxShCloseBtn").onclick = close;
      bd.querySelector("#pvxMsShare").onclick = () => { close(); window.PRIOVEX_SHARE.share({ id: appId }); };
      bd.querySelector("#pvxMsFull").onclick = () => { close(); toggleFullscreen(null); };

      const msSfx = bd.querySelector("#pvxMsSfx");
      if (msSfx) msSfx.onclick = () => {
        const next = window.PRIOVEX_TACTILE.setAudio(!window.PRIOVEX_TACTILE.isAudioOn());
        msSfx.classList.toggle("on", next);
        msSfx.innerHTML = next ? "&#128266; Click SFX: ON" : "&#128264; Click SFX: OFF";
        const hdrSfx = document.getElementById("tactile-sfx-toggle");
        if (hdrSfx) { hdrSfx.classList.toggle("on", next); hdrSfx.textContent = next ? "SFX: ON" : "SFX"; }
      };
      const msTheme = bd.querySelector("#pvxMsTheme");
      if (msTheme) msTheme.onclick = () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        msTheme.innerHTML = next === "dark" ? "&#9788; Light Mode" : "&#9790; Dark Mode";
      };
      const msRanks = bd.querySelector("#pvxMsRanks");
      if (msRanks) msRanks.onclick = () => { close(); window.PRIOVEX_SCORES.openLeaderboard("heat"); };
      const msLegal = bd.querySelector("#pvxMsLegal");
      if (msLegal) msLegal.onclick = () => { close(); window.PRIOVEX_TACTILE.openLegal(); };
      const msTel = bd.querySelector("#pvxMsTel");
      if (msTel) msTel.onclick = () => { close(); window.PRIOVEX_TACTILE.toggleTelemetry(); };
      const msScores = bd.querySelector("#pvxMsScores");
      if (msScores) msScores.onclick = () => { close(); window.PRIOVEX_SCORES.openLeaderboard(appId); };
      const msGuide = bd.querySelector("#pvxMsGuide");
      if (msGuide && onGuide) msGuide.onclick = () => { close(); onGuide(); };
      const msExit = bd.querySelector("#pvxMsExit");
      if (msExit) msExit.onclick = () => { close(); exitToHub(EXIT_HREF); };

      window.PRIOVEX_HAPTICS.syncButtons();
      bd.classList.add("open");
      window.PRIOVEX_HAPTICS.trigger("tap");
    }

    return { open, close };
  })();

  function mountMobileBottomNav() {
    if (document.getElementById("pvxMobileNav")) return;
    const p = (window.location.pathname || "").toLowerCase();
    const isGames = p.endsWith("games.html");
    const isPg = p.endsWith("playground.html");
    const isApps = p.endsWith("apps.html");
    const isHome = !isGames && !isPg && !isApps && !p.endsWith("privacy.html");

    const nav = document.createElement("nav");
    nav.id = "pvxMobileNav";
    nav.setAttribute("aria-label", "Mobile Navigation");
    nav.innerHTML = `
      <a href="./index.html" class="mn-item${isHome ? " active" : ""}">
        <svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg>
        <span data-i18n="nav_home">Home</span>
      </a>
      <a href="./games.html" class="mn-item${isGames ? " active-gm" : ""}">
        <svg viewBox="0 0 24 24"><rect x="2.5" y="7" width="19" height="11" rx="4"/><path d="M6.5 12.5h4M8.5 10.5v4"/><circle cx="15.5" cy="11.5" r="0.9"/><circle cx="17.5" cy="13.5" r="0.9"/></svg>
        <span data-i18n="nav_games">Games</span>
      </a>
      <a href="./playground.html" class="mn-item${isPg ? " active" : ""}">
        <svg viewBox="0 0 24 24"><path d="M4 12h2l2-5 3 10 3-7 2 4 2-2h2"/></svg>
        <span data-i18n="nav_pg">Sounds</span>
      </a>
      <a href="./apps.html" class="mn-item${isApps ? " active" : ""}">
        <svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/></svg>
        <span data-i18n="nav_all">All</span>
      </a>
      <button type="button" class="mn-item rk" data-pvx-scores="heat">
        <svg viewBox="0 0 24 24"><path d="M6 9H4a2 2 0 0 1 0-4h2"/><path d="M18 9h2a2 2 0 0 0 0-4h-2"/><path d="M6 4h12v6a6 6 0 0 1-12 0V4z"/><path d="M12 16v4M8 20h8"/></svg>
        <span data-i18n="nav_ranks">Ranks</span>
      </button>`;
    document.body.appendChild(nav);
    document.body.classList.add("pvx-has-mnav");
  }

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
const hp = e.target.closest("[data-pvx-haptics]");
if (hp) { e.preventDefault(); e.stopPropagation(); window.PRIOVEX_HAPTICS.toggle(); return; }
const sc = e.target.closest("[data-pvx-scores]");
if (sc && window.PRIOVEX_SCORES) { e.preventDefault(); e.stopPropagation(); window.PRIOVEX_SCORES.openLeaderboard(sc.getAttribute("data-pvx-scores") || "heat"); return; }
const fs = e.target.closest("[data-pvx-fullscreen]");
if (fs) { e.preventDefault(); toggleFullscreen(null); return; }
const sh = e.target.closest("[data-pvx-share]");
if (sh && window.PRIOVEX_SHARE) {
e.preventDefault(); e.stopPropagation();
window.PRIOVEX_SHARE.share({
id: sh.getAttribute("data-pvx-share") || undefined,
file: sh.getAttribute("data-share-file") || undefined,
title: sh.getAttribute("data-share-title") || undefined,
score: sh.getAttribute("data-share-score") || undefined,
level: sh.getAttribute("data-share-level") || undefined
});
return;
}
const mn = e.target.closest("[data-pvx-menu]");
if (mn && window.PRIOVEX_MOBILE_SHEET) {
e.preventDefault(); e.stopPropagation();
const csM = document.querySelector("script[data-pvx-app]");
const aidM = csM ? csM.getAttribute("data-pvx-app") : "hub";
window.PRIOVEX_MOBILE_SHEET.open({
isHub: aidM === "hub",
appId: aidM,
isGame: IS_GAME_FLAT,
title: mn.getAttribute("data-menu-title") || (aidM === "hub" ? "Quick Settings" : document.title.split("—")[0].split("|")[0].trim()),
onGuide: (window.PRIOVEX_HUB && window.PRIOVEX_HUB.openTutorial) ? window.PRIOVEX_HUB.openTutorial : null
});
return;
}
const ex = e.target.closest("[data-pvx-exit]");
if (ex) { e.preventDefault(); window.PRIOVEX_HAPTICS.trigger("tap"); exitToHub(ex.getAttribute("data-pvx-exit") || EXIT_HREF); }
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
if (appId && appId !== "hub") window.PRIOVEX_RANK.recordActivity(appId.replace(/^pg-/, ""), 2);
const hasUnifiedBar = !!document.getElementById("pvxUnifiedBar");
if (appId === "hub") {
mountMobileBottomNav();
}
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
const langEl = window.PRIOVEX_I18N.buildLangSelect();
langEl.classList.add("pvx-desk-only");
group.appendChild(langEl);
const hapBtn = document.createElement("button"); hapBtn.type = "button"; hapBtn.className = "pvx-core-btn pvx-desk-only";
hapBtn.setAttribute("data-pvx-haptics", "1"); hapBtn.setAttribute("data-compact", "1"); hapBtn.title = "Toggle Haptic Feedback";
group.appendChild(hapBtn);
if (IS_GAME_FLAT) {
const sBtn = document.createElement("button"); sBtn.type = "button"; sBtn.className = "pvx-core-btn pvx-score-btn pvx-desk-only"; sBtn.innerHTML = "&#127942; Scores"; sBtn.setAttribute("data-pvx-scores", appId); group.appendChild(sBtn);
}
const shBtn = document.createElement("button"); shBtn.type = "button"; shBtn.className = "pvx-core-btn pvx-share-btn pvx-desk-only"; shBtn.innerHTML = "&#8599; Share"; shBtn.setAttribute("data-pvx-share", appId); shBtn.title = "Share this experience"; group.appendChild(shBtn);
const gBtn = document.createElement("button"); gBtn.type = "button"; gBtn.className = "pvx-core-btn pvx-desk-only"; gBtn.textContent = "? Guide"; gBtn.onclick = () => tut.open(0); group.appendChild(gBtn);
const fBtn = document.createElement("button"); fBtn.type = "button"; fBtn.className = "pvx-core-btn pvx-desk-only"; fBtn.innerHTML = "&#x26F6; Full"; fBtn.onclick = () => toggleFullscreen(null); group.appendChild(fBtn);
const moreBtn = document.createElement("button"); moreBtn.type = "button"; moreBtn.className = "pvx-core-btn pvx-more-btn"; moreBtn.innerHTML = "&#8943;"; moreBtn.title = "Menu (Share, Haptics, Language, Guide, Fullscreen)"; moreBtn.setAttribute("data-pvx-menu", "1"); moreBtn.setAttribute("data-menu-title", meta.title || "Controls"); group.appendChild(moreBtn);
const xBtn = document.createElement("button"); xBtn.type = "button"; xBtn.className = "pvx-core-btn pvx-exit-btn"; xBtn.innerHTML = "&#10005; Exit"; xBtn.title = "Quick Exit (Alt+X)"; xBtn.onclick = () => { window.PRIOVEX_HAPTICS.trigger("tap"); exitToHub(EXIT_HREF); }; group.appendChild(xBtn);
if (slot) slot.appendChild(group); else document.body.appendChild(group);
}
const splashEl = document.querySelector("#startupOverlay, #entryOverlay, #startOverlay, #igniteOverlay, #overlay, #entryVeil, #splash, #unlockOverlay");
if (splashEl && !splashEl.querySelector(".pvx-quick-exit-pin")) {
const pin = document.createElement("div");
pin.className = "pvx-quick-exit-pin";
pin.innerHTML = `<button type="button" class="pvx-qe-share" data-pvx-share="${escHtml(appId)}" title="Share">&#8599; Share</button><button type="button" class="pvx-qe-exit" data-pvx-exit="${escHtml(EXIT_HREF)}" title="Quick Exit (Alt+X)">&#10005; Exit</button>`;
splashEl.appendChild(pin);
}
}
window.PRIOVEX_HAPTICS.syncButtons();
document.dispatchEvent(new CustomEvent("priovex:ready", { detail: reg }));
const runIdle = window.requestIdleCallback || ((fn) => setTimeout(fn, 60));
runIdle(() => {
window.PRIOVEX_I18N.autoDetect().catch(() => {});
loadRegistry().then((fresh) => {
if (fresh && Array.isArray(fresh.apps) && fresh.hubVersion !== reg.hubVersion) {
reg = fresh; window.PRIOVEX_HUB.registry = fresh;
document.dispatchEvent(new CustomEvent("priovex:ready", { detail: fresh }));
}
}).catch(() => {});
});
}
window.PRIOVEX_HUB = {
version: CORE_VERSION, engineVersion: ENGINE_VERSION, registry: FALLBACK_REGISTRY,
loadRegistry, toggleFullscreen, exitToHub,
openTutorialFor: (id) => { const f = (FALLBACK_REGISTRY.apps || []).concat(FALLBACK_REGISTRY.games || []).find((a) => a.id === id); createTutorialController(f || { title: "PRIOVEX | LABS" }).open(0); }
};
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootCore);
else bootCore();
})();
