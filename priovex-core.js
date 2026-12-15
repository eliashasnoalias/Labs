/* PRIOVEX | LABS Core v0.23 · VEXORA™ v0.141 · LUMAVEX™ v0.141 */
(function () {
"use strict";
const CORE_VERSION = "0.23";
const ENGINE_VERSION = "0.141";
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
function getPoints(e) {
try {
if (typeof e.getCoalescedEvents === "function") {
const evs = e.getCoalescedEvents();
if (evs && evs.length) return evs;
}
} catch (err) {}
return [e];
}
function getPoint(e) {
const pts = getPoints(e);
const last = pts[pts.length - 1] || e;
return { clientX: last.clientX, clientY: last.clientY, pointerType: e.pointerType || "touch", pointerId: e.pointerId };
}
// Bind ultra-sensitive 120-240Hz raw pointer pipeline (pointerrawupdate + coalesced fallback + pointer capture)
function bind(el, opts) {
if (!el || !opts) return;
const supportsRaw = "onpointerrawupdate" in window;
let activeId = null, lastX = 0, lastY = 0;
el.addEventListener("pointerdown", (e) => {
if (opts.preventDefault !== false) e.preventDefault();
activeId = e.pointerId;
try { if (el.setPointerCapture) el.setPointerCapture(e.pointerId); } catch (_) {}
lastX = e.clientX; lastY = e.clientY;
if (opts.onDown) opts.onDown({ clientX: e.clientX, clientY: e.clientY, dx: 0, dy: 0, pointerType: e.pointerType, raw: e });
});
const handleMove = (e) => {
if (activeId !== null && e.pointerId !== activeId) return;
if (activeId === null && e.pointerType === "touch") return;
const pts = getPoints(e);
for (let i = 0; i < pts.length; i++) {
const p = pts[i];
const dx = p.clientX - lastX, dy = p.clientY - lastY;
lastX = p.clientX; lastY = p.clientY;
if (opts.onMove) opts.onMove({ clientX: p.clientX, clientY: p.clientY, dx, dy, pointerType: e.pointerType, raw: e });
}
};
if (supportsRaw) el.addEventListener("pointerrawupdate", handleMove, { passive: true });
else el.addEventListener("pointermove", handleMove, { passive: true });
const end = (e) => {
if (activeId !== null && e.pointerId !== activeId) return;
activeId = null;
if (opts.onUp) opts.onUp(e);
};
el.addEventListener("pointerup", end, { passive: true });
el.addEventListener("pointercancel", end, { passive: true });
}
// Global Range Slider Touch-Capture Sensitivity Enhancer (zero vertical slip-off on phones!)
function enhanceSliders() {
let activeSl = null, slId = null;
function applySl(sl, clientX) {
const r = sl.getBoundingClientRect();
if (r.width <= 0) return;
const min = parseFloat(sl.min || "0"), max = parseFloat(sl.max || "100"), step = parseFloat(sl.step || "1");
const t = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
let val = min + t * (max - min);
if (Number.isFinite(step) && step > 0) val = Math.round((val - min) / step) * step + min;
val = Math.max(min, Math.min(max, Number(val.toFixed(6))));
if (String(sl.value) !== String(val)) {
sl.value = String(val);
sl.dispatchEvent(new Event("input", { bubbles: true }));
}
}
document.addEventListener("pointerdown", (e) => {
const sl = e.target && e.target.tagName === "INPUT" && e.target.type === "range" ? e.target : null;
if (!sl) return;
activeSl = sl; slId = e.pointerId;
try { if (sl.setPointerCapture) sl.setPointerCapture(e.pointerId); } catch (_) {}
applySl(sl, e.clientX);
window.PRIOVEX_HAPTICS.trigger("light");
}, { passive: true });
const onMove = (e) => {
if (!activeSl || (slId !== null && e.pointerId !== slId)) return;
const pt = getPoint(e);
applySl(activeSl, pt.clientX);
};
if ("onpointerrawupdate" in window) document.addEventListener("pointerrawupdate", onMove, { passive: true });
else document.addEventListener("pointermove", onMove, { passive: true });
const endSl = (e) => {
if (!activeSl || (slId !== null && e.pointerId !== slId)) return;
activeSl.dispatchEvent(new Event("change", { bubbles: true }));
activeSl = null; slId = null;
};
document.addEventListener("pointerup", endSl, { passive: true });
document.addEventListener("pointercancel", endSl, { passive: true });
}
return { getPoint, getPoints, bind, enhanceSliders };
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

  // ==========================================================================
  // UNIVERSAL CUSTOMIZABLE 16-STEP BEAT SEQUENCER (VEXORA™ v0.141)
  // ==========================================================================
  
  // ==========================================================================
  // PRIOVEX MASTER AUDIO ENGINE (VEXORA™ v0.141 — SITEWIDE STUDIO MASTER BUS)
  // Auto-intercepts every AudioContext -> Unified Volume, Mute, Tone, Warmth,
  // De-Harsh Conditioning, Transparent Limiter, Live Meter & Capture Tap!
  // ==========================================================================
  window.PRIOVEX_MASTER_AUDIO = (function () {
    const STORE_KEY = "pvx_master_audio_v2";
    const state = { vol: 0.96, muted: false, tone: 1.0, warmth: 0.0 };
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (saved && typeof saved === "object") {
        if (typeof saved.vol === "number" && Number.isFinite(saved.vol)) state.vol = Math.max(0, Math.min(1, saved.vol));
        if (typeof saved.muted === "boolean") state.muted = saved.muted;
        if (typeof saved.tone === "number" && Number.isFinite(saved.tone)) state.tone = Math.max(0, Math.min(1, saved.tone));
        if (typeof saved.warmth === "number" && Number.isFinite(saved.warmth)) state.warmth = Math.max(0, Math.min(4, saved.warmth));
      }
    } catch (e) {}

    const trackedCtxs = new Set();
    let activeAnalyser = null;
    let meterBuf = null;

    function persist() {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function toneToHz(norm) {
      const n = Math.max(0, Math.min(1, norm)); return n >= 0.98 ? 20000 : (380 * Math.pow(50, n));
    }

    function applyToCtx(ctx) {
      if (!ctx || !ctx._pvxMasterOut) return;
      const now = ctx.currentTime;
      const targetVol = state.muted ? 0.0001 : Math.max(0.0001, state.vol);
      const toneHz = toneToHz(state.tone);
      const toneComp = 0.76 + 0.24 * state.tone;
      try {
        ctx._pvxMasterOut.gain.setTargetAtTime(targetVol * toneComp, now, 0.02);
        if (ctx._pvxToneLpf) ctx._pvxToneLpf.frequency.setTargetAtTime(toneHz, now, 0.02);
        if (ctx._pvxWarmShelf) ctx._pvxWarmShelf.gain.setTargetAtTime(state.warmth, now, 0.03);
      } catch (e) {}
    }

    function applyAll() {
      trackedCtxs.forEach((ctx) => {
        if (!ctx || ctx.state === "closed") { trackedCtxs.delete(ctx); return; }
        applyToCtx(ctx);
      });
      syncUI();
      document.dispatchEvent(new CustomEvent("priovex:master-audio", { detail: { ...state } }));
    }

    // Install transparent Web Audio master bus hook on AudioNode.prototype.connect
    let _origConnect = null, _origDisconnect = null;
    function ensureMasterChain(ctx) {
      if (!ctx || ctx._pvxMasterIn) return ctx && ctx._pvxMasterIn;
      try {
        const mIn = ctx.createGain(); mIn.gain.value = 1.0;
        const hpf = ctx.createBiquadFilter(); hpf.type = "highpass"; hpf.frequency.value = 26; hpf.Q.value = 0.7071;
        const warm = ctx.createBiquadFilter(); warm.type = "lowshelf"; warm.frequency.value = 110; warm.gain.value = state.warmth;
        const deH = ctx.createGain(); deH.gain.value = 1.0;
        const tone = ctx.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = toneToHz(state.tone); tone.Q.value = 0.7071;
        const lim = ctx.createDynamicsCompressor();
        lim.threshold.value = -0.6; lim.knee.value = 3.0; lim.ratio.value = 8; lim.attack.value = 0.002; lim.release.value = 0.09;
        const mOut = ctx.createGain();
        mOut.gain.value = state.muted ? 0.0001 : Math.max(0.0001, state.vol * (0.76 + 0.24 * state.tone));
        const an = ctx.createAnalyser(); an.fftSize = 128; an.smoothingTimeConstant = 0.78;
        let mDest = null;
        try { if (typeof ctx.createMediaStreamDestination === "function") mDest = ctx.createMediaStreamDestination(); } catch (e) {}

        ctx._pvxMasterIn = mIn;
        ctx._pvxWarmShelf = warm;
        ctx._pvxToneLpf = tone;
        ctx._pvxMasterOut = mOut;
        ctx._pvxMasterAnalyser = an;
        ctx._pvxMediaDest = mDest;

        _origConnect.call(mIn, hpf);
        _origConnect.call(hpf, warm);
        _origConnect.call(warm, deH);
        _origConnect.call(deH, tone);
        _origConnect.call(tone, lim);
        _origConnect.call(lim, mOut);
        _origConnect.call(mOut, an);
        _origConnect.call(an, ctx.destination);
        if (mDest) _origConnect.call(mOut, mDest);

        trackedCtxs.add(ctx);
        activeAnalyser = an;
        meterBuf = new Uint8Array(an.frequencyBinCount);
        return mIn;
      } catch (e) {
        return null;
      }
    }

    try {
      if (typeof AudioNode !== "undefined" && AudioNode.prototype && !AudioNode.prototype._pvxHooked) {
        _origConnect = AudioNode.prototype.connect;
        _origDisconnect = AudioNode.prototype.disconnect;
        AudioNode.prototype._pvxHooked = true;
        AudioNode.prototype.connect = function (dest, outIdx, inIdx) {
          try {
            const ctx = this.context;
            if (ctx && dest === ctx.destination && this !== ctx._pvxMasterAnalyser && this !== ctx._pvxMasterOut && !this._pvxBypassMaster && !(typeof ScriptProcessorNode !== "undefined" && this instanceof ScriptProcessorNode)) {
              const masterIn = ensureMasterChain(ctx);
              if (masterIn) {
                if (arguments.length === 1) return _origConnect.call(this, masterIn);
                if (arguments.length === 2) return _origConnect.call(this, masterIn, outIdx);
                return _origConnect.call(this, masterIn, outIdx, inIdx);
              }
            }
          } catch (e) {}
          return _origConnect.apply(this, arguments);
        };
        AudioNode.prototype.disconnect = function () {
          try {
            const ctx = this.context;
            if (ctx && arguments.length >= 1 && arguments[0] === ctx.destination && ctx._pvxMasterIn) {
              try { _origDisconnect.call(this, ctx._pvxMasterIn); } catch (e) {}
            }
          } catch (e) {}
          return _origDisconnect.apply(this, arguments);
        };
      }
    } catch (e) {}

    function setVolume(v01) {
      state.vol = Math.max(0, Math.min(1, Number(v01)));
      if (state.vol > 0.01 && state.muted) state.muted = false;
      persist(); applyAll();
      return state.vol;
    }
    function setMuted(m) {
      state.muted = !!m;
      persist(); applyAll();
      window.PRIOVEX_HAPTICS.trigger("tap");
      return state.muted;
    }
    function toggleMute() { return setMuted(!state.muted); }
    function setTone(t01) {
      state.tone = Math.max(0, Math.min(1, Number(t01)));
      persist(); applyAll();
      return state.tone;
    }
    function setWarmth(db) {
      state.warmth = Math.max(0, Math.min(4, Number(db)));
      persist(); applyAll();
      return state.warmth;
    }

    function getPrimaryCtx() {
      let best = null;
      trackedCtxs.forEach((c) => {
        if (!c || c.state === "closed") { trackedCtxs.delete(c); return; }
        if (!best || c.state === "running") best = c;
      });
      return best;
    }

    function getLevelBands() {
      const ctx = getPrimaryCtx();
      const an = (ctx && ctx._pvxMasterAnalyser) || activeAnalyser;
      if (!an || state.muted || (ctx && ctx.state !== "running")) return [0.06, 0.06, 0.06, 0.06];
      if (!meterBuf || meterBuf.length !== an.frequencyBinCount) meterBuf = new Uint8Array(an.frequencyBinCount);
      an.getByteFrequencyData(meterBuf);
      const n = meterBuf.length;
      const avg = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += meterBuf[i]; return Math.min(1, s / (Math.max(1, b - a) * 210)); };
      return [avg(1, Math.min(4, n)), avg(4, Math.min(12, n)), avg(12, Math.min(28, n)), avg(28, Math.min(54, n))];
    }

    function syncUI() {
      const pct = Math.round(state.vol * 100);
      const hz = toneToHz(state.tone);
      const hzTxt = hz >= 1000 ? ((hz / 1000).toFixed(1) + " kHz") : (Math.round(hz) + " Hz");
      document.querySelectorAll("[data-pvx-master-mute]").forEach((b) => {
        b.setAttribute("aria-pressed", String(!state.muted));
        b.classList.toggle("muted", state.muted);
        b.classList.toggle("on", !state.muted);
        b.innerHTML = state.muted ? "&#128263;" : "&#128266;";
        b.title = state.muted ? "Unmute Master Audio (M)" : "Mute Master Audio (M)";
      });
      document.querySelectorAll("[data-pvx-master-vol]").forEach((sl) => { if (document.activeElement !== sl) sl.value = String(pct); });
      document.querySelectorAll("[data-pvx-master-vol-lbl]").forEach((el) => { el.textContent = state.muted ? "MUTE" : (pct + "%"); });
      document.querySelectorAll("[data-pvx-master-tone]").forEach((sl) => { if (document.activeElement !== sl) sl.value = String(Math.round(state.tone * 100)); });
      document.querySelectorAll("[data-pvx-master-tone-lbl]").forEach((el) => { el.textContent = hzTxt; });
      document.querySelectorAll("[data-pvx-master-warm]").forEach((sl) => { if (document.activeElement !== sl) sl.value = String(Math.round(state.warmth * 10)); });
      document.querySelectorAll("[data-pvx-master-warm-lbl]").forEach((el) => { el.textContent = "+" + state.warmth.toFixed(1) + " dB"; });
    }

    let meterRaf = null, lastMeterMs = 0;
    function startMeterLoop() {
      if (meterRaf) return;
      const step = (now) => {
        if (document.hidden) { meterRaf = null; return; }
        meterRaf = requestAnimationFrame(step);
        if (now - lastMeterMs < 55) return;
        lastMeterMs = now;
        const bars = document.querySelectorAll(".pvx-ma-meter");
        if (!bars.length) return;
        const levels = getLevelBands();
        bars.forEach((wrap) => {
          const ch = wrap.children;
          for (let i = 0; i < ch.length && i < levels.length; i++) {
            ch[i].style.transform = `scaleY(${Math.max(0.16, levels[i]).toFixed(2)})`;
          }
        });
      };
      meterRaf = requestAnimationFrame(step);
    }
    document.addEventListener("visibilitychange", () => { if (!document.hidden && !meterRaf) startMeterLoop(); });

    return {
      getState: () => ({ ...state }),
      setVolume, setMuted, toggleMute, setTone, setWarmth,
      getPrimaryCtx,
      getPrimaryMasterNode: () => { const c = getPrimaryCtx(); return c && c._pvxMasterOut; },
      getPrimaryStream: () => { const c = getPrimaryCtx(); return c && c._pvxMediaDest ? c._pvxMediaDest.stream : null; },
      getPrimaryAnalyser: () => { const c = getPrimaryCtx(); return (c && c._pvxMasterAnalyser) || activeAnalyser; },
      syncUI, startMeterLoop
    };
  })();

  // ==========================================================================
  // PRIOVEX VIDEO ENGINE (LUMAVEX™ v0.141 — UNIVERSAL 60FPS VIDEO & CAPTURE)
  // ==========================================================================
  window.PRIOVEX_VIDEO_ENGINE = (function () {
    const STORE_KEY = "pvx_video_prefs_v1";
    const prefs = { fpsCap: 60, brightness: 100, saturation: 100 };
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (s && typeof s === "object") {
        if (s.fpsCap === 30 || s.fpsCap === 60) prefs.fpsCap = s.fpsCap;
        if (typeof s.brightness === "number") prefs.brightness = Math.max(75, Math.min(130, s.brightness));
        if (typeof s.saturation === "number") prefs.saturation = Math.max(70, Math.min(145, s.saturation));
      }
    } catch (e) {}

    function findPrimaryCanvas() {
      const preferred = ["mainCanvas", "stageCanvas", "aetherCanvas", "voidCanvas", "gameCanvas", "gfCanvas", "saCanvas", "canvas"];
      for (let i = 0; i < preferred.length; i++) {
        const el = document.getElementById(preferred[i]);
        if (el && el.tagName === "CANVAS") return el;
      }
      let best = null, bestArea = 0;
      document.querySelectorAll("canvas").forEach((c) => {
        if (c.id === "tactileCanvas" || c.id === "monkeyTouchCanvas") return;
        const r = c.getBoundingClientRect();
        const area = r.width * r.height;
        if (area > bestArea) { bestArea = area; best = c; }
      });
      return best;
    }

    function applyVisualGrade() {
      const cv = findPrimaryCanvas();
      if (!cv) return;
      if (prefs.brightness === 100 && prefs.saturation === 100) {
        cv.style.filter = "";
      } else {
        cv.style.filter = `brightness(${(prefs.brightness / 100).toFixed(2)}) saturate(${(prefs.saturation / 100).toFixed(2)})`;
      }
      document.querySelectorAll("[data-pvx-vid-bright]").forEach((sl) => { if (document.activeElement !== sl) sl.value = String(prefs.brightness); });
      document.querySelectorAll("[data-pvx-vid-bright-lbl]").forEach((el) => { el.textContent = prefs.brightness + "%"; });
      document.querySelectorAll("[data-pvx-vid-sat]").forEach((sl) => { if (document.activeElement !== sl) sl.value = String(prefs.saturation); });
      document.querySelectorAll("[data-pvx-vid-sat-lbl]").forEach((el) => { el.textContent = prefs.saturation + "%"; });
      document.querySelectorAll("[data-pvx-vid-fps]").forEach((b) => { b.textContent = prefs.fpsCap === 30 ? "Video: 30fps Eco" : "Video: 60fps HD"; });
    }

    function persist() { try { localStorage.setItem(STORE_KEY, JSON.stringify(prefs)); } catch (e) {} }
    function setBrightness(v) { prefs.brightness = Math.max(75, Math.min(130, Number(v) || 100)); persist(); applyVisualGrade(); }
    function setSaturation(v) { prefs.saturation = Math.max(70, Math.min(145, Number(v) || 100)); persist(); applyVisualGrade(); }
    function toggleFpsMode() { prefs.fpsCap = prefs.fpsCap === 60 ? 30 : 60; persist(); applyVisualGrade(); window.PRIOVEX_HAPTICS.trigger("tap"); return prefs.fpsCap; }

    function openUniversalRecorder(slug) {
      const cv = findPrimaryCanvas();
      if (!cv || !window.PRIOVEX_REC_STUDIO) return;
      // Ensure PRIOVEX_REC_STUDIO has a valid registration using live PRIOVEX_MASTER_AUDIO fallback!
      window.PRIOVEX_REC_STUDIO.ensureDefault({
        slug: slug || ((window.location.pathname || "").split("/").pop().replace(/\.html$/i, "")) || "studio",
        getCanvas: findPrimaryCanvas,
        ensureAudio: () => {
          const c = window.PRIOVEX_MASTER_AUDIO.getPrimaryCtx();
          if (c && c.state !== "running") c.resume().catch(() => {});
          return !!c;
        },
        getAudioCtx: () => window.PRIOVEX_MASTER_AUDIO.getPrimaryCtx(),
        getMasterNode: () => window.PRIOVEX_MASTER_AUDIO.getPrimaryMasterNode(),
        getAudioStream: () => window.PRIOVEX_MASTER_AUDIO.getPrimaryStream(),
        getAnalyser: () => window.PRIOVEX_MASTER_AUDIO.getPrimaryAnalyser()
      });
      window.PRIOVEX_REC_STUDIO.open();
    }

    return { findPrimaryCanvas, applyVisualGrade, setBrightness, setSaturation, toggleFpsMode, getTargetFps: () => prefs.fpsCap, openUniversalRecorder };
  })();

window.PRIOVEX_SEQUENCER = (function () {
    const TRACK_LABELS = ["KICK", "SNARE", "HAT", "BASS"];
    const PRESETS = {
      house:  { name: "House 4x4",     rows: [[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0],[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0]] },
      broken: { name: "Broken Sync",   rows: [[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],[1,0,0,0,0,0,1,0,0,1,0,0,1,0,0,0]] },
      ukg:    { name: "UKG 2-Step",    rows: [[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],[0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,1],[1,0,0,1,0,0,0,1,0,0,1,0,0,1,0,0]] },
      dub:    { name: "Half-Time Dub", rows: [[1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],[1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0]] },
      euclid: { name: "Euclidean 5/16",rows: [[1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],[1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1],[1,0,0,1,0,0,0,0,1,0,0,1,0,0,0,0]] },
      clear:  { name: "Clear All",     rows: [[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]] }
    };
    const instances = {};
    function cloneRows(rows) { return rows.map((r) => r.slice(0, 16)); }

    function createInstance(slug, opts) {
      const key = "pvx_seq_" + slug + "_v1";
      const labels = (opts && opts.labels) || TRACK_LABELS;
      let rows = cloneRows(PRESETS.house.rows), customized = false;
      try {
        const saved = JSON.parse(localStorage.getItem(key) || "null");
        if (saved && Array.isArray(saved.rows) && saved.rows.length === 4) { rows = cloneRows(saved.rows); customized = !!saved.customized; }
      } catch (e) {}

      const inst = {
        slug, labels, rows, customized, curStep: -1, cellEls: [],
        save() { try { localStorage.setItem(key, JSON.stringify({ rows: this.rows, customized: this.customized })); } catch (e) {} },
        syncFromKit(kArr, sArr, hArr, bArr, force) {
          if (this.customized && !force) return;
          const norm = (a) => {
            const out = new Array(16).fill(0);
            if (!Array.isArray(a)) return out;
            if (a.length === 16 && a.every((v) => v === 0 || v === 1 || typeof v === "boolean")) {
              for (let i = 0; i < 16; i++) out[i] = a[i] ? 1 : 0;
            } else {
              for (let i = 0; i < a.length; i++) { const idx = Number(a[i]); if (idx >= 0 && idx < 16) out[idx] = 1; }
            }
            return out;
          };
          if (kArr) this.rows[0] = norm(kArr);
          if (sArr) this.rows[1] = norm(sArr);
          if (hArr) this.rows[2] = norm(hArr);
          if (bArr) this.rows[3] = norm(bArr);
          this.refreshUI();
        },
        setPreset(pKey) {
          const p = PRESETS[pKey]; if (!p) return;
          this.rows = cloneRows(p.rows); this.customized = pKey !== "clear";
          this.save(); this.refreshUI(); window.PRIOVEX_HAPTICS.trigger("tap");
        },
        randomize() {
          const rng = window.PRIOVEX_RNG;
          const euc = (pulses, rot) => {
            const out = new Array(16).fill(0);
            for (let i = 0; i < pulses; i++) out[(Math.floor((i * 16) / pulses) + rot) % 16] = 1;
            return out;
          };
          this.rows[0] = euc(rng.rangeInt(2, 5), 0);
          this.rows[1] = euc(rng.rangeInt(1, 3), 4);
          this.rows[2] = euc(rng.rangeInt(6, 12), rng.rangeInt(0, 2));
          this.rows[3] = euc(rng.rangeInt(3, 7), rng.rangeInt(0, 3));
          this.customized = true; this.save(); this.refreshUI(); window.PRIOVEX_HAPTICS.trigger("shuffle");
        },
        isHit(trackIdx, step16, fallbackBool) {
          const s = ((step16 % 16) + 16) % 16;
          if (trackIdx === 0) this.setPlayhead(s);
          const row = this.rows[trackIdx];
          return row ? !!row[s] : !!fallbackBool;
        },
        setPlayhead(step16) {
          if (this.curStep === step16) return;
          const prev = this.curStep; this.curStep = step16;
          if (!this.cellEls.length) return;
          for (let r = 0; r < 4; r++) {
            if (prev >= 0 && this.cellEls[r] && this.cellEls[r][prev]) this.cellEls[r][prev].classList.remove("now");
            if (step16 >= 0 && this.cellEls[r] && this.cellEls[r][step16]) this.cellEls[r][step16].classList.add("now");
          }
        },
        refreshUI() {
          for (let r = 0; r < 4; r++) {
            if (!this.cellEls[r]) continue;
            for (let c = 0; c < 16; c++) if (this.cellEls[r][c]) this.cellEls[r][c].classList.toggle("on", !!this.rows[r][c]);
          }
        }
      };
      instances[slug] = inst;
      return inst;
    }

    function get(slug, opts) { return instances[slug] || createInstance(slug, opts); }

    function mount(container, slug, opts) {
      if (!container) return null;
      const inst = get(slug, opts);
      if (container.querySelector(".pvx-seq-box")) return inst;
      const box = document.createElement("div");
      box.className = "pvx-seq-box";
      box.innerHTML =
        '<div class="pvx-seq-head">' +
          '<span class="pvx-seq-title">&#127929; 16-STEP BEAT SEQUENCER</span>' +
          '<div class="pvx-seq-actions">' +
            '<select class="pvx-seq-sel" aria-label="Beat Preset">' +
              Object.keys(PRESETS).map((k) => `<option value="${k}">${PRESETS[k].name}</option>`).join("") +
            '</select>' +
            '<button type="button" class="pvx-seq-btn" data-sq-rand title="Randomize 16-Step Beat">&#127922; Rand</button>' +
          '</div>' +
        '</div>' +
        '<div class="pvx-seq-rows"></div>';
      const rowsWrap = box.querySelector(".pvx-seq-rows");
      inst.cellEls = [[], [], [], []];
      for (let r = 0; r < 4; r++) {
        const rowEl = document.createElement("div"); rowEl.className = "pvx-seq-row";
        const lbl = document.createElement("span"); lbl.className = "pvx-seq-lbl"; lbl.textContent = inst.labels[r] || TRACK_LABELS[r];
        rowEl.appendChild(lbl);
        const cellsWrap = document.createElement("div"); cellsWrap.className = "pvx-seq-cells";
        for (let c = 0; c < 16; c++) {
          const cell = document.createElement("button"); cell.type = "button";
          cell.className = "pvx-seq-cell" + (c % 4 === 0 ? " beat" : "") + (inst.rows[r][c] ? " on" : "");
          cell.setAttribute("aria-label", `${inst.labels[r]} step ${c + 1}`);
          cell.addEventListener("pointerdown", (e) => {
            e.preventDefault();
            inst.rows[r][c] = inst.rows[r][c] ? 0 : 1; inst.customized = true;
            cell.classList.toggle("on", !!inst.rows[r][c]); inst.save(); window.PRIOVEX_HAPTICS.trigger("tap");
          });
          cellsWrap.appendChild(cell); inst.cellEls[r][c] = cell;
        }
        rowEl.appendChild(cellsWrap); rowsWrap.appendChild(rowEl);
      }
      const sel = box.querySelector(".pvx-seq-sel");
      sel.addEventListener("change", () => inst.setPreset(sel.value));
      box.querySelector("[data-sq-rand]").addEventListener("click", () => inst.randomize());
      container.appendChild(box);
      return inst;
    }
    return { get, mount, PRESETS };
  })();

  // ==========================================================================
  // FULL-VIEWPORT RESPONSIVE TOUCH & ZERO-BLACK-SCREEN GUARANTEE
  // ==========================================================================
  window.PRIOVEX_FULL_TOUCH = (function () {
function init() {
if (window.PRIOVEX_TOUCH && window.PRIOVEX_TOUCH.enhanceSliders) window.PRIOVEX_TOUCH.enhanceSliders();
requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
setTimeout(() => window.dispatchEvent(new Event("resize")), 140);
}
return { init, spawn: function () {} };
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
const FALLBACK_REGISTRY = {"hubVersion": "0.23", "brand": {"name": "PRIOVEX | LABS", "url": "./index.html", "canonicalOrigin": "https://labs.priovex.app", "socialHandle": "@priovexofficial", "socialUrl": "https://x.com/priovexofficial", "tagline": "Touch · Sound · Visuals · Games"}, "engine": {"name": "VEXORA™", "version": "0.141", "fullName": "PRIOVEX VEXORA™ Studio Binaural Audio Engine v0.141", "tagline": "Velvet-Noise Binaural Reverb · Zero-Latency Touch · Crisp Perc · 3D HRTF"}, "visualEngine": {"name": "LUMAVEX™", "version": "0.141", "fullName": "PRIOVEX LUMAVEX™ Visual & Video Engine v0.141", "tagline": "60fps 3D Volumetric Canvas · 120Hz Raw Touch Pipeline · Mobile-First UI"}, "ecosystem": [{"id": "quant-intel", "division": "QUANT & INTELLIGENCE", "label": "PRIOVEX Markets & Global Intelligence", "shortLabel": "Markets & Intel Terminal", "url": "https://markets.priovex.app", "description": "Live equity & options screening, technical charts, GDELT conflict radar, and real-time market intelligence."}], "apps": [{"id": "orpheon-hall", "num": "08", "title": "ORPHEON HALL", "subtitle": "3D Binaural Philharmonic & Symphonic EDM Chamber", "category": "3D Audio-Visual Studio", "isNew": false, "baseHeat": 96, "file": "orpheon-hall.html", "visualTheme": "orpheon", "standalone": true, "badge": "Philharmonic & EDM 3D", "bpm": "72–142 BPM", "accent": "#f2bd62", "accentSecondary": "#67c8ff", "description": "Step onto a 3D HRTF binaural philharmonic & symphonic EDM concert stage. Drag 10 orchestral orbs around your head, conduct open air for live harp swells, switch 4 concert halls, or drop Philharmonia ZIP packs into Stem 10.", "tags": ["10-Stem HRTF", "4 Concert Halls", "Philly Vault ZIP", "Conductor Touch"], "tutorial": [{"title": "Drag 10 3D Instrument Orbs", "body": "Drag any glowing orchestral orb (Violins, Cello, Contrabass, Bass Clarinet, French Horns, Harp, Timpani, Symphonic Pulse, Canopy Choir, Philly Vault) around the binaural listener sweet spot."}, {"title": "Conduct & Sculpt the Hall", "body": "Touch open stage space to conduct live harp swells, morph Philharmonic ↔ Symphonic EDM, drop Philharmonia MP3/WAV/ZIP packs into Stem 10, or hit Shuffle anytime."}]}, {"id": "guofeng-portal", "num": "N2", "title": "GUOFENG PORTAL", "subtitle": "国风声景 · 15-String Guzheng & Ink-Wash Sanctuary", "category": "3D Audio-Visual Studio", "isNew": false, "baseHeat": 92, "file": "guofeng-portal.html", "visualTheme": "guofeng", "standalone": true, "badge": "国风声景", "bpm": "64–112 BPM", "accent": "#e5b96f", "accentSecondary": "#4fd1a5", "description": "Chinese acoustic-visual sanctuary featuring a playable 15-string Guzheng ribbon, Guqin, Dizi, Erhu, ethereal silk falsetto vocals, 6 ink-wash 3D worlds, and 6-stage evolving Song Arcs.", "tags": ["15-String Guzheng", "Silk Vocals", "6 Sanctuaries"], "tutorial": [{"title": "Play the 15-String Guzheng", "body": "Swipe or tap across the bottom 15-string ribbon (or press A–; and Z–B) to strum warm pentatonic phrases with live shockwaves."}, {"title": "Explore 6 Sanctuaries & Vocals", "body": "Switch between Shan Shui, Lotus Mandala, Dragon Silk, Bianzhong, Pagoda, and Taiji worlds, toggle silk vocals, and hit Shuffle for instant new compositions."}]}, {"id": "siam-voltage", "num": "N3", "title": "SIAM VOLTAGE", "subtitle": "Beach Road · 3D Palms · Rot Hae · Isaan Phin & Mor Lam", "category": "3D Audio-Visual Studio", "isNew": false, "baseHeat": 95, "file": "siam-voltage.html", "visualTheme": "siam", "standalone": true, "badge": "Thai Street", "bpm": "116–154 BPM", "accent": "#ffb800", "accentSecondary": "#00f0ff", "description": "Midnight Thai street sound-system studio: cruise Beach Road flanked by 3D swaying palms, shred a 12-fret Isaan Phin, fire Temple Bells & Songkran splashes, with Mor Lam vocal chants.", "tags": ["Beach Road", "Mor Lam Vocals", "12-Fret Phin", "3D Palms"], "tutorial": [{"title": "Switch Thai Night Scenes", "body": "Jump between Beach Road Palm Cruise, Rot Hae Wall, Kranok Vortex, and Cyber Truck — tap the Temple Bell or Songkran Splash pads live."}, {"title": "Play Isaan Phin & Mor Lam Vocals", "body": "Swipe the 12-fret Phin strip or tap the stage to play melodies, switch Sai Yor / Sam Cha / Mor Lam Sing grooves, and toggle natural Mor Lam vocal chants."}]}, {"id": "priophonk", "num": "N4", "title": "PRIOPHONK", "subtitle": "10 Phonk Variants · 16-Step Beat Sequencer · Warm Bronze 808s", "category": "3D Audio-Visual Studio", "isNew": false, "baseHeat": 93, "file": "priophonk.html", "visualTheme": "phonk", "standalone": true, "badge": "10 Variants · Pure Phonk", "bpm": "72–158 BPM", "accent": "#ff2a85", "accentSecondary": "#00f0ff", "description": "Pure instrumental Phonk studio: 10 Markov variants from OG Memphis to Drift & Brazilian Phonk, warm bronze TR-808 cowbells, 16-step beat sequencer, 5-stem mixer, Chopped & Screwed FX, and velvet-noise rooms.", "tags": ["10 Variants", "16-Step Beats", "Bronze Cowbell", "Chop & Screw"], "tutorial": [{"title": "Switch 10 Phonk Variants & Rooms", "body": "Jump between OG Memphis, Drift, Rare, Wave, Cosmic, Phonk House, Brazilian Auto, Dirt/Metal, G-Phonk, and Jungle Phonk across 5 velvet-noise acoustic rooms."}, {"title": "Sculpt Beats, Cowbells & Chopped FX", "body": "Program the 16-step 808/Snare/Hat/Cowbell beat sequencer, jam the 8-key warm bronze cowbell strip (keys A–K), sweep the latched XY filter, or toggle Chopped & Screwed FX."}]}, {"id": "velvet-voltage", "num": "01", "title": "VELVET VOLTAGE", "subtitle": "Generative Organic Sanctuary · 8 Classic Worlds & Soul Vocals", "category": "3D Audio-Visual Studio", "isNew": false, "baseHeat": 91, "file": "velvet-voltage.html", "visualTheme": "velvet", "standalone": true, "badge": "8 Art Worlds", "bpm": "84–138 BPM", "accent": "#e8b86d", "accentSecondary": "#58c9ec", "description": "Every launch composes a fresh musical progression and algorithmic art world alongside 8 classic gallery installations, warm soulful vocal harmonies, 3-tab dock, and Dual A+V / 24-bit WAV recording.", "tags": ["Soul Vocals", "8 Art Worlds", "Touch Stage", "Dual A+V + WAV"], "tutorial": [{"title": "Shuffle Sound & Visuals Anytime", "body": "Tap Shuffle to roll a fresh musical mode, tempo, and visual world on the spot."}, {"title": "Touch & Play + Soul Vocals", "body": "Glide across the canvas to play harmonics and toggle warm soulful vocal harmonies from the top bar."}]}, {"id": "sunken-nave", "num": "02", "title": "THE SUNKEN NAVE", "subtitle": "Submerged Gothic Cathedral · Octobass & Cathedral Choir", "category": "3D Audio-Visual Studio", "isNew": false, "baseHeat": 87, "file": "sunken-nave.html", "visualTheme": "cathedral", "standalone": true, "badge": "Cathedral 3D", "bpm": "118–132 BPM", "accent": "#22d3ee", "accentSecondary": "#818cf8", "description": "3D submerged gothic cathedral with 10 spatial stems, resonant cathedral choir vocals, distortion-free Hydro Pressure filtering with Hold/Latch ON, 120 Hz mono sub, and Universal Rec Studio.", "tags": ["Cathedral Choir", "Hydro-Organ", "Latched XY", "10 Stems"], "tutorial": [{"title": "3D Cathedral Depth", "body": "Tap PLAY to awaken the submerged cathedral and drag the canvas to steer through flooded arches."}, {"title": "Choir Vocals & Latched XY", "body": "Toggle resonant Cathedral Choir vocals in the top bar and sculpt Hydro Pressure on the latched XY pad."}]}, {"id": "night-current", "num": "03", "title": "NIGHT CURRENT", "subtitle": "Nocturnal Doppler Highway · Liquid DnB & Airy Vocals", "category": "3D Audio-Visual Studio", "isNew": false, "baseHeat": 89, "file": "night-current.html", "visualTheme": "highway", "standalone": true, "badge": "Liquid DnB", "bpm": "134–174 BPM", "accent": "#22e6ff", "accentSecondary": "#ff922b", "description": "3D wet-asphalt highway studio with 10-stem spatial mixer, 4 DnB / UKG / Breakbeat kits, airy liquid vocal chops, Latched Touch XY Doppler velocity, and Universal Rec Studio.", "tags": ["Liquid Vocals", "Doppler 3D", "DnB & UKG", "60fps Rec"], "tutorial": [{"title": "Nocturnal Doppler Velocity", "body": "Tap PLAY to ignite the highway engine across Liquid DnB, Deep Roller, UKG, and Breakbeat."}, {"title": "Liquid Vocals & Touch XY", "body": "Toggle airy Liquid vocal chops in the top bar and steer camera yaw/pitch directly on the stage."}]}, {"id": "inside-the-spruce", "num": "04", "title": "INSIDE THE SPRUCE", "subtitle": "3D Acoustic Soundbox · 4 Wood Chambers & Chamber Vocals", "category": "3D Audio-Visual Studio", "isNew": false, "baseHeat": 86, "file": "spruce.html", "visualTheme": "spruce", "standalone": true, "badge": "Acoustic 3D", "bpm": "96–126 BPM", "accent": "#f5a642", "accentSecondary": "#49b6a8", "description": "Step inside a resonant amber acoustic soundbox. Swipe across 4 glowing strings, switch 4 stereo wood convolver rooms, layer intimate chamber vocal hums, and record Dual A+V or 24-bit WAV.", "tags": ["Chamber Vocals", "Touch Strings", "4 Wood Rooms", "Rec Studio"], "tutorial": [{"title": "Step Inside the Soundbox", "body": "Swipe directly across the 4 illuminated strings on the canvas to play warm acoustic harmonics."}, {"title": "Wood Chambers & Vocals", "body": "Toggle intimate chamber vocal hums and switch between 4 procedural stereo wood rooms."}]}], "games": [{"id": "aether", "num": "G1", "title": "AETHER", "subtitle": "3D Hyperspace Tunnel Flight · Multi-Level · Turbo Starry Dust", "category": "3D Flight Game", "isNew": false, "baseHeat": 96, "file": "game-aether.html", "visualTheme": "aether", "standalone": true, "badge": "Multi-Level · Turbo Dust", "bpm": "Adaptive", "accent": "#22d3ee", "accentSecondary": "#a855f7", "description": "Pilot a 3D Delta Craft through 8+ evolving cosmic warp sectors with fixed-step spring physics, hyperspace Starry Dust in Turbo Mode, instant Pause, Shuffle soundtracks, and Sitewide High Scoring.", "tags": ["Multi-Level", "Turbo Dust", "Instant Pause", "High Scores"], "tutorial": [{"title": "Smooth 3D Flight & Pause", "body": "Drag anywhere (or WASD / Arrows) to bank your Delta Craft. Press P or tap Pause anytime for instant freeze and clean audio mute."}, {"title": "Turbo Starry Dust & Phase Drop", "body": "Hold TURBO (or Shift) to ignite Starry Dust and earn 2x points. Tap Drop (Space / double-tap) at 100% to shatter barriers."}]}, {"id": "nullspace", "num": "G2", "title": "NULLSPACE", "subtitle": "3D Vector Void & Gravity-Slingshot Survival", "category": "Void Strategy Game", "isNew": false, "baseHeat": 90, "file": "game-nullspace.html", "visualTheme": "nullspace", "standalone": true, "badge": "Gravity Physics · Multi-Wave", "bpm": "Adaptive", "accent": "#a855f7", "accentSecondary": "#38bdf8", "description": "Place gravitational Singularity Wells inside a living vector void to bend Void Pulses into golden Harmonic Anchors, detonate Collapse Waves, pause instantaneously, and climb the Sitewide Leaderboard.", "tags": ["Gravity Physics", "Instant Pause", "Multi-Wave", "High Scores"], "tutorial": [{"title": "Bend Gravity in the Void", "body": "Hold and drag anywhere to open a Singularity Well that curves Void Pulses away from your Core into golden anchors."}, {"title": "Collapse Waves & Instant Pause", "body": "Fire Collapse (Space) at 100% energy to clear the void. Tap Pause or press P anytime."}]}, {"id": "pulse-drift", "num": "G3", "title": "PULSE DRIFT", "subtitle": "Tactile Harmonic Reflex Arcade · Overdrive Starry Dust", "category": "Reflex Arcade Game", "isNew": false, "baseHeat": 88, "file": "game-pulse-drift.html", "visualTheme": "pulsedrift", "standalone": true, "badge": "Reflex Arcade · Overdrive", "bpm": "Adaptive", "accent": "#38bdf8", "accentSecondary": "#f5a642", "description": "Guide your Resonance Core with silky spring-damper touch physics to chain harmonic orbs, enter Starry Dust Overdrive, weave past Fracture Shards, fire Phase Bursts, and set Sitewide records.", "tags": ["Spring Physics", "Instant Pause", "Overdrive Dust", "High Scores"], "tutorial": [{"title": "Fluid Spring Steering", "body": "Drag anywhere (or WASD / Arrows) to glide smoothly, stack orb combos up to x12, and enter Starry Dust Overdrive."}, {"title": "Phase Bursts & Pause", "body": "Fire Phase Burst (Space / double-tap) at 100% charge to shatter all shards. Tap Pause or press P anytime."}]}], "betaStatus": "beta"};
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
const KEY = "pvx_haptics_v2";
let enabled = true, tacAc = null;
try { const s = localStorage.getItem(KEY); if (s === "0") enabled = false; } catch (e) {}
const PATTERNS = {
light: 20, tap: 24, pluck: 28, heavy: 44,
combo: [24, 26, 34], burst: [36, 24, 56], hit: [48, 28, 48], pause: 26, shuffle: [24, 26, 32]
};
function syncButtons() {
document.querySelectorAll("[data-pvx-haptics]").forEach((btn) => {
btn.setAttribute("aria-pressed", String(enabled));
btn.classList.toggle("on", enabled);
const compact = btn.hasAttribute("data-compact");
btn.textContent = compact ? (enabled ? "📳 ON" : "📳 OFF") : (enabled ? "📳 Haptics: ON" : "📳 Haptics: OFF");
});
}
function playTactileThump(kind) {
try {
const AC = window.AudioContext || window.webkitAudioContext;
if (!AC) return;
if (!tacAc) tacAc = new AC({ latencyHint: "interactive" });
if (tacAc.state === "suspended" || tacAc.state === "interrupted") tacAc.resume().catch(() => {});
if (tacAc.state !== "running") return;
const now = tacAc.currentTime, o = tacAc.createOscillator(), g = tacAc.createGain();
o.type = "sine";
const f0 = kind === "heavy" || kind === "hit" ? 82 : (kind === "pluck" ? 112 : 94);
o.frequency.setValueAtTime(f0, now); o.frequency.exponentialRampToValueAtTime(42, now + 0.022);
g.gain.setValueAtTime(0.0005, now); g.gain.linearRampToValueAtTime(0.032, now + 0.003); g.gain.exponentialRampToValueAtTime(0.0004, now + 0.026);
o.connect(g); g._pvxBypassMaster = true; g.connect(tacAc.destination);
o.start(now); o.stop(now + 0.03);
} catch (e) {}
}
function trigger(kind) {
if (!enabled) return;
let vibrated = false;
try { if (navigator && typeof navigator.vibrate === "function") vibrated = !!navigator.vibrate(PATTERNS[kind] || 24); } catch (e) {}
if (!vibrated || kind === "heavy" || kind === "shuffle") playTactileThump(kind || "tap");
}
function setEnabled(on) {
enabled = !!on;
try { localStorage.setItem(KEY, enabled ? "1" : "0"); } catch (e) {}
syncButtons();
if (enabled) trigger("heavy");
return enabled;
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
font-size: 11px; font-weight: 700; height: 31px; padding: 0 10px; border-radius: 999px; cursor: pointer;
text-decoration: none; display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; outline: none;
}
.pvx-lang-sel { padding: 0 8px; max-width: 92px; text-overflow: ellipsis; }
.pvx-core-btn:hover, .pvx-lang-sel:hover { border-color: #38bdf8; background: rgba(16, 34, 62, 0.98); color: #fff; }
.pvx-core-btn.on { background: rgba(52, 211, 153, 0.18); border-color: rgba(52, 211, 153, 0.55); color: #a7f3d0; }
.pvx-core-btn.pvx-exit-btn { border-color: rgba(251, 113, 133, 0.55); background: rgba(88, 16, 34, 0.88); color: #ffe4e6; }
.pvx-core-btn.pvx-exit-btn:hover { background: #e11d48; border-color: #fda4af; color: #fff; }




/* Universal Mobile Touch Ergonomics & High-Sensitivity Feedback (v0.23) */
html, body, canvas, button, a, [role="button"], input[type="range"] {
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
}
button, [role="button"], .pvx-core-btn {
  transition: transform 0.08s ease, background 0.14s ease, border-color 0.14s ease;
}
button:active, [role="button"]:active, .pvx-core-btn:active { transform: scale(0.95); }
input[type="range"] {
  touch-action: none !important; cursor: pointer; min-height: 28px;
}
.pvx-core-slot-group { display: inline-flex; align-items: center; gap: 5px; flex-wrap: nowrap; }
@media (max-width: 780px) {
  .pvx-core-btn { min-height: 34px; padding: 0 11px; font-size: 11px; }
  input[type="range"] { min-height: 32px; }
  button, .hbtn, .btn, .dtab, .ub-btn, .pill-btn, .tab-btn, .dock-tab { min-height: 32px; }
  .dock-panel, .console-body, .drawer-body, .dock-body { -webkit-overflow-scrolling: touch; }
}

/* Refined Universal Tactile Slider & Control Ergonomics */
input[type="range"] { touch-action: none; cursor: pointer; }
/* Main-Screen Hub Master Audio Strip */
#pvxHubMasterStrip {
  margin: 10px 0 4px; padding: 8px 12px; border-radius: 14px;
  background: linear-gradient(135deg, rgba(12, 20, 38, 0.94), rgba(10, 14, 28, 0.96));
  border: 1px solid rgba(56, 189, 248, 0.30);
  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.32);
}
.pvx-ma-grp { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.pvx-ma-kicker { font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; font-weight: 900; letter-spacing: 0.12em; color: #38bdf8; white-space: nowrap; }
.pvx-ma-mute {
  appearance: none; width: 30px; height: 30px; border-radius: 50%; border: 1px solid rgba(56, 189, 248, 0.48);
  background: rgba(56, 189, 248, 0.16); color: #e0f2fe; font-size: 13px; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.pvx-ma-mute.muted { border-color: rgba(251, 113, 133, 0.6); background: rgba(136, 19, 55, 0.72); color: #ffe4e6; }
.pvx-ma-sl-wrap { display: inline-flex; align-items: center; gap: 6px; font-family: ui-monospace, Menlo, monospace; font-size: 10px; color: #94a3b8; }
.pvx-ma-sl-wrap strong { color: #f8fafc; min-width: 34px; text-align: right; }
.pvx-ma-sl { width: 84px; height: 22px; accent-color: #38bdf8; }
.pvx-ma-meter { display: inline-flex; align-items: flex-end; gap: 2px; height: 15px; width: 18px; flex-shrink: 0; }
.pvx-ma-meter i { display: block; width: 3px; height: 100%; border-radius: 2px; background: linear-gradient(180deg, #34d399, #38bdf8); transform-origin: bottom; transform: scaleY(0.18); transition: transform 0.06s linear; }


/* Master Audio & Video Refined Popover */
#pvxMasterAvPop {
  position: fixed; top: max(54px, calc(48px + env(safe-area-inset-top))); right: 10px; z-index: 100004;
  width: min(290px, calc(100vw - 20px)); background: rgba(7, 12, 24, 0.98);
  border: 1px solid rgba(56, 189, 248, 0.46); border-radius: 16px; padding: 12px 13px;
  box-shadow: 0 22px 58px rgba(0, 0, 0, 0.82); color: #f1f5f9;
  display: none; flex-direction: column; gap: 9px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
#pvxMasterAvPop.open { display: flex; }
.pvx-mav-row { display: flex; flex-direction: column; gap: 2px; }
.pvx-mav-top { display: flex; justify-content: space-between; font-family: ui-monospace, Menlo, monospace; font-size: 10px; color: #94a3b8; }
.pvx-mav-top strong { color: #7dd3fc; }
.pvx-mav-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 2px; }
@media (max-width: 680px) {
  #pvxHubMasterStrip { padding: 7px 10px; gap: 7px; }
  .pvx-ma-sl { width: 72px; }
    }

.pvx-seq-box { background: rgba(8, 13, 25, 0.94); border: 1px solid rgba(56, 189, 248, 0.28); border-radius: 12px; padding: 9px 10px; margin: 6px 0; display: flex; flex-direction: column; gap: 6px; }
.pvx-seq-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }
.pvx-seq-title { font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; font-weight: 800; letter-spacing: 0.10em; color: #38bdf8; }
.pvx-seq-actions { display: flex; align-items: center; gap: 5px; }
.pvx-seq-sel, .pvx-seq-btn { appearance: none; height: 24px; padding: 0 8px; border-radius: 7px; border: 1px solid rgba(148, 163, 184, 0.28); background: rgba(15, 23, 42, 0.95); color: #e2f3ff; font-family: ui-monospace, Menlo, monospace; font-size: 9.5px; font-weight: 700; cursor: pointer; }
.pvx-seq-rows { display: flex; flex-direction: column; gap: 4px; }
.pvx-seq-row { display: grid; grid-template-columns: 42px 1fr; align-items: center; gap: 5px; }
.pvx-seq-lbl { font-family: ui-monospace, Menlo, monospace; font-size: 8.5px; font-weight: 800; color: #94a3b8; letter-spacing: 0.05em; }
.pvx-seq-cells { display: grid; grid-template-columns: repeat(16, minmax(0, 1fr)); gap: 2px; touch-action: manipulation; }
.pvx-seq-cell { appearance: none; height: 22px; min-width: 0; border-radius: 4px; cursor: pointer; border: 1px solid rgba(148, 163, 184, 0.18); background: rgba(15, 23, 42, 0.85); transition: background 0.08s ease, transform 0.08s ease; }
.pvx-seq-cell.beat { border-color: rgba(56, 189, 248, 0.34); }
.pvx-seq-cell.on { background: linear-gradient(180deg, #38bdf8, #0284c7); border-color: #bae6fd; }
.pvx-seq-cell.now { box-shadow: 0 0 0 1.5px #f5a642; transform: scaleY(1.12); }
.pvx-menu-pop { position: fixed; top: 48px; right: 10px; z-index: 100002; width: min(240px, calc(100vw - 20px)); background: rgba(8, 13, 26, 0.98); border: 1px solid rgba(56, 189, 248, 0.44); border-radius: 16px; padding: 10px; box-shadow: 0 20px 54px rgba(0, 0, 0, 0.82); display: none; flex-direction: column; gap: 7px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
.pvx-menu-pop.open { display: flex; }
.pvx-menu-pop .pvx-core-btn, .pvx-menu-pop .pvx-lang-sel { width: 100%; max-width: none; height: 34px; justify-content: flex-start; padding: 0 12px; font-size: 12px; border-radius: 10px; }
@media (max-width: 780px) {
  header, .top-bar, .top-hud, #top-bar { flex-wrap: wrap !important; gap: 5px !important; padding: 6px 8px !important; }
  header::-webkit-scrollbar, .top-bar::-webkit-scrollbar, .top-hud::-webkit-scrollbar, #top-bar::-webkit-scrollbar { display: none; }
  .brand-sub, .brand-divider { display: none !important; }
}

.pvx-beta-badge {
display: inline-block; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
font-size: 8px; font-weight: 500; letter-spacing: 0.06em; text-transform: lowercase;
color: #9ca3af; opacity: 0.58; background: none; border: none; padding: 0; line-height: 1;
vertical-align: bottom; margin-left: -3px; white-space: nowrap;
}
.pvx-beta-dot { display: none; }

.pvx-core-btn.pvx-share-btn { border-color: rgba(56, 189, 248, 0.52); background: rgba(14, 165, 233, 0.16); color: #bae6fd; }
.pvx-core-btn.pvx-share-btn:hover { background: #0ea5e9; color: #04101d; border-color: #7dd3fc; }
.pvx-core-btn.pvx-exit-btn, .ub-btn.exit, .tab-pill.exit, .nav-pill.exit, .pill.exit {
position: sticky; right: 0; z-index: 8;
box-shadow: -8px 0 14px rgba(5, 8, 17, 0.92);
}
.card-share {
height: 36px; width: 36px; padding: 0; border-radius: 9px; border: 1px solid rgba(56, 189, 248, 0.34);
background: rgba(14, 165, 233, 0.12); color: #7dd3fc; font-size: 13px; font-weight: 800; cursor: pointer;
display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; touch-action: manipulation;
}
.card-share:hover { background: #38bdf8; color: #04101d; border-color: #7dd3fc; }
.pvx-core-btn.pvx-score-btn { border-color: rgba(245, 166, 66, 0.52); background: rgba(245, 166, 66, 0.14); color: #fde68a; }
.pvx-core-floating-bar { position: fixed; top: max(8px, env(safe-area-inset-top)); right: 10px; z-index: 99990; display: inline-flex; align-items: center; gap: 5px; padding: 4px 6px; border-radius: 999px; background: rgba(6, 12, 24, 0.94); border: 1px solid rgba(56, 189, 248, 0.34); }
@media (max-width: 720px) { .pvx-core-btn, .pvx-lang-sel { height: 30px; padding: 0 8px; font-size: 10.5px; } .pvx-lang-sel { max-width: 66px; } }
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
let recording = false, startTime = 0, timerId = null, meterRaf = null, mediaRec = null, wavNode = null, wavSink = null;
let wavL = [], wavR = [], lastBlob = null, lastExt = "webm", lastIsAudio = false;
function shouldStamp() { return recording && logoStamp && (mode === "dual" || mode === "visual"); }
function saveBlobToVault(blob, name) {
return new Promise((res) => {
if (!window.indexedDB || !blob) return res(false);
blob.arrayBuffer().then((ab) => {
const req = indexedDB.open("VelvetVoltageSampleVault", 1);
req.onupgradeneeded = (e) => { if (!e.target.result.objectStoreNames.contains("samples")) e.target.result.createObjectStore("samples", { keyPath: "id" }); };
req.onsuccess = (e) => {
try {
const db = e.target.result, tx = db.transaction("samples", "readwrite");
tx.objectStore("samples").put({ id: "rec_" + Date.now(), name, type: blob.type || "audio/wav", size: ab.byteLength, data: ab, arrayBuffer: ab, addedAt: Date.now(), createdAt: Date.now() });
tx.oncomplete = () => res(true); tx.onerror = () => res(false);
} catch (_) { res(false); }
};
req.onerror = () => res(false);
}).catch(() => res(false));
});
}
function ensureDrawer() {
if (drawer) return;
backdrop = document.createElement("div"); backdrop.style.cssText = "position:fixed;inset:0;z-index:100006;background:rgba(2,6,14,0.72);display:none;";
drawer = document.createElement("aside"); drawer.setAttribute("role", "dialog"); drawer.setAttribute("aria-modal", "true"); drawer.setAttribute("aria-label", "PRIOVEX Universal Rec Studio");
drawer.style.cssText = "position:fixed;top:10px;right:10px;bottom:10px;z-index:100007;width:min(395px,calc(100vw - 20px));background:rgba(8,14,26,0.98);border:1px solid rgba(56,189,248,0.44);border-radius:20px;box-shadow:0 24px 64px rgba(0,0,0,0.82);color:#eaf6ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;display:none;flex-direction:column;overflow:hidden;";
drawer.innerHTML =
'<div style="display:flex;align-items:center;justify-content:space-between;padding:13px 16px;border-bottom:1px solid rgba(56,189,248,0.22);background:linear-gradient(135deg,rgba(56,189,248,0.12),rgba(168,85,247,0.08));">' +
'<div><strong style="font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:#38bdf8;">&#9679; Universal Rec Studio</strong><div style="font-size:10.5px;color:#94a3b8;">60fps Dual A+V &middot; Silent Video &middot; 24/32-bit WAV &middot; HD PNG</div></div>' +
'<button type="button" id="pvxRecClose" style="background:rgba(15,23,42,0.94);border:1px solid rgba(148,163,184,0.34);color:#e2e8f0;border-radius:999px;padding:5px 12px;font-size:11.5px;font-weight:800;cursor:pointer;">Done</button>' +
'</div>' +
'<div style="flex:1;overflow-y:auto;padding:13px 15px;display:flex;flex-direction:column;gap:11px;">' +
'<div style="background:rgba(255,255,255,0.035);border:1px solid rgba(255,255,255,0.09);border-radius:14px;padding:11px;display:flex;flex-direction:column;gap:9px;">' +
'<div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;font-weight:800;color:#38bdf8;"><span>CAPTURE FORMAT</span><strong id="pvxRecTimer" style="font-family:ui-monospace,monospace;font-size:13px;color:#fff;">00:00</strong></div>' +
'<div id="pvxRecModes" style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
'<button type="button" data-rm="dual" style="padding:9px 6px;border-radius:10px;border:1px solid #38bdf8;background:rgba(56,189,248,0.20);color:#fff;font-size:11px;font-weight:800;cursor:pointer;">Dual A+V (60fps)</button>' +
'<button type="button" data-rm="visual" style="padding:9px 6px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);color:#cbd5e1;font-size:11px;font-weight:700;cursor:pointer;">Visual Only (HD)</button>' +
'<button type="button" data-rm="wav24" style="padding:9px 6px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);color:#cbd5e1;font-size:11px;font-weight:700;cursor:pointer;">24-bit WAV</button>' +
'<button type="button" data-rm="wav32" style="padding:9px 6px;border-radius:10px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.03);color:#cbd5e1;font-size:11px;font-weight:700;cursor:pointer;">32-bit Float WAV</button>' +
'</div>' +
'<div style="height:6px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;"><div id="pvxRecMeter" style="height:100%;width:8%;background:linear-gradient(90deg,#34d399,#38bdf8,#f43f5e);transition:width 0.06s linear;"></div></div>' +
'<button type="button" id="pvxRecStampBtn" style="padding:8px 10px;border-radius:10px;border:1px solid rgba(56,189,248,0.42);background:rgba(56,189,248,0.12);color:#e2f3ff;font-size:11px;font-weight:700;cursor:pointer;">PRIOVEX | LABS Watermark: ON</button>' +
'<div style="display:grid;grid-template-columns:1.6fr 1fr;gap:7px;">' +
'<button type="button" id="pvxRecActionBtn" style="padding:11px;border-radius:11px;border:1px solid rgba(251,113,133,0.72);background:rgba(225,29,72,0.34);color:#fff;font-size:12px;font-weight:900;cursor:pointer;">&#9679; START REC</button>' +
'<button type="button" id="pvxRecPngBtn" style="padding:11px;border-radius:11px;border:1px solid rgba(56,189,248,0.44);background:rgba(14,165,233,0.14);color:#bae6fd;font-size:11.5px;font-weight:800;cursor:pointer;">&#128247; HD PNG</button>' +
'</div></div>' +
'<div id="pvxRecPreviewCard" style="display:none;background:rgba(255,255,255,0.035);border:1px solid rgba(56,189,248,0.30);border-radius:14px;padding:11px;flex-direction:column;gap:9px;">' +
'<div style="display:flex;justify-content:space-between;font-size:10.5px;font-weight:800;color:#38bdf8;"><span>LATEST RECORDED TAKE</span><span id="pvxRecMeta" style="font-family:ui-monospace,monospace;color:#cbd5e1;">—</span></div>' +
'<div id="pvxRecMediaWrap"></div>' +
'<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
'<button type="button" id="pvxRecDownloadBtn" style="padding:9px;border-radius:10px;border:none;background:linear-gradient(135deg,#38bdf8,#0ea5e9);color:#04101d;font-size:11.5px;font-weight:900;cursor:pointer;">&#11015; Download</button>' +
'<button type="button" id="pvxRecVaultBtn" style="padding:9px;border-radius:10px;border:1px solid rgba(52,211,153,0.55);background:rgba(16,185,129,0.18);color:#a7f3d0;font-size:11px;font-weight:800;cursor:pointer;">+ Save to Vault</button>' +
'</div></div>' +
'<div style="font-size:10px;color:#64748b;text-align:center;">100% local browser capture &middot; labs.priovex.app</div>' +
'</div>';
document.body.appendChild(backdrop); document.body.appendChild(drawer);
const close = () => { drawer.style.display = "none"; backdrop.style.display = "none"; if (meterRaf) { cancelAnimationFrame(meterRaf); meterRaf = null; } };
backdrop.addEventListener("click", close); drawer.querySelector("#pvxRecClose").addEventListener("click", close);
drawer.querySelectorAll("#pvxRecModes button").forEach((btn) => { btn.addEventListener("click", () => { if (recording) return; mode = btn.getAttribute("data-rm"); drawer.querySelectorAll("#pvxRecModes button").forEach((b) => { const on = b === btn; b.style.borderColor = on ? "#38bdf8" : "rgba(255,255,255,0.12)"; b.style.background = on ? "rgba(56,189,248,0.20)" : "rgba(255,255,255,0.03)"; b.style.color = on ? "#fff" : "#cbd5e1"; }); window.PRIOVEX_HAPTICS.trigger("tap"); }); });
drawer.querySelector("#pvxRecStampBtn").addEventListener("click", (e) => { logoStamp = !logoStamp; e.currentTarget.textContent = "PRIOVEX | LABS Watermark: " + (logoStamp ? "ON" : "OFF"); window.PRIOVEX_HAPTICS.trigger("tap"); });
drawer.querySelector("#pvxRecPngBtn").addEventListener("click", () => { window.PRIOVEX_HAPTICS.trigger("tap"); if (cfg && cfg.getCanvas) exportHdFrame(cfg.getCanvas(), cfg.slug, cfg.toast); });
drawer.querySelector("#pvxRecDownloadBtn").addEventListener("click", () => { window.PRIOVEX_HAPTICS.trigger("tap"); if (lastBlob) downloadBlob(lastBlob, `priovex-labs-${(cfg && cfg.slug) || "studio"}-${formatStamp()}.${lastExt}`); });
drawer.querySelector("#pvxRecVaultBtn").addEventListener("click", async (e) => {
if (!lastBlob) return;
const b = e.currentTarget, fname = `priovex-${(cfg && cfg.slug) || "take"}-${formatStamp()}.${lastExt}`;
const ok = await saveBlobToVault(lastBlob, fname);
b.textContent = ok ? "✓ Saved!" : "Vault N/A";
if (ok && cfg && cfg.onVaultSaved) cfg.onVaultSaved();
setTimeout(() => { b.textContent = "+ Save to Vault"; }, 1800);
});
drawer.querySelector("#pvxRecActionBtn").addEventListener("click", toggleRec);
}
function startMeter() {
if (meterRaf) return;
const bar = drawer && drawer.querySelector("#pvxRecMeter");
const loop = () => {
if (!drawer || drawer.style.display === "none") { meterRaf = null; return; }
meterRaf = requestAnimationFrame(loop);
if (bar && window.PRIOVEX_MASTER_AUDIO) {
const lv = window.PRIOVEX_MASTER_AUDIO.getLevelBands();
bar.style.width = Math.max(6, Math.round(Math.max(lv[0], lv[1], lv[2], lv[3]) * 100)) + "%";
}
};
meterRaf = requestAnimationFrame(loop);
}
function showTake(blob, ext, isAudio) {
lastBlob = blob; lastExt = ext; lastIsAudio = !!isAudio;
const url = URL.createObjectURL(blob), mb = (blob.size / 1048576).toFixed(2);
drawer.querySelector("#pvxRecMeta").textContent = `${ext.toUpperCase()} · ${mb} MB`;
drawer.querySelector("#pvxRecMediaWrap").innerHTML = isAudio ? `<audio controls src="${url}" style="width:100%;"></audio>` : `<video controls playsinline src="${url}" style="width:100%;max-height:190px;border-radius:10px;background:#000;"></video>`;
drawer.querySelector("#pvxRecVaultBtn").style.display = isAudio ? "block" : "none";
drawer.querySelector("#pvxRecPreviewCard").style.display = "flex";
}
function toggleRec() {
if (!cfg) return;
const btn = drawer.querySelector("#pvxRecActionBtn"), tm = drawer.querySelector("#pvxRecTimer");
window.PRIOVEX_HAPTICS.trigger("heavy");
if (!recording) {
if (mode !== "visual" && cfg.ensureAudio && !cfg.ensureAudio()) return;
recording = true; startTime = Date.now(); btn.innerHTML = "&#9632; STOP REC"; btn.style.background = "#e11d48";
clearInterval(timerId);
timerId = setInterval(() => { const s = Math.floor((Date.now() - startTime) / 1000); tm.textContent = `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`; }, 250);
if (mode === "wav24" || mode === "wav32") {
const ac = (cfg.getAudioCtx && cfg.getAudioCtx()) || window.PRIOVEX_MASTER_AUDIO.getPrimaryCtx();
const src = (cfg.getMasterNode && cfg.getMasterNode()) || window.PRIOVEX_MASTER_AUDIO.getPrimaryMasterNode();
if (!ac || !src) { recording = false; clearInterval(timerId); btn.innerHTML = "&#9679; START REC"; return; }
wavL = []; wavR = [];
try {
wavNode = ac.createScriptProcessor(4096, 2, 2);
wavNode.onaudioprocess = (ev) => { if (!recording) return; wavL.push(new Float32Array(ev.inputBuffer.getChannelData(0))); wavR.push(new Float32Array(ev.inputBuffer.numberOfChannels > 1 ? ev.inputBuffer.getChannelData(1) : ev.inputBuffer.getChannelData(0))); };
wavSink = ac.createGain(); wavSink.gain.value = 0; wavSink._pvxBypassMaster = true;
src.connect(wavNode); wavNode.connect(wavSink).connect(ac.destination);
} catch (e) { recording = false; clearInterval(timerId); btn.innerHTML = "&#9679; START REC"; }
} else {
try {
const c = cfg.getCanvas(), isVis = mode === "visual";
const aStream = (!isVis && ((cfg.getAudioStream && cfg.getAudioStream()) || window.PRIOVEX_MASTER_AUDIO.getPrimaryStream())) || null;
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
recording = false; clearInterval(timerId); btn.innerHTML = "&#9679; START REC"; btn.style.background = "rgba(225,29,72,0.34)";
if (wavNode) {
const ac = (cfg.getAudioCtx && cfg.getAudioCtx()) || window.PRIOVEX_MASTER_AUDIO.getPrimaryCtx();
const src = (cfg.getMasterNode && cfg.getMasterNode()) || window.PRIOVEX_MASTER_AUDIO.getPrimaryMasterNode();
try { if (src) src.disconnect(wavNode); wavNode.disconnect(); if (wavSink) wavSink.disconnect(); } catch (e) {}
wavNode = null; wavSink = null;
if (wavL.length && ac) showTake(mode === "wav32" ? encodeWav32Float(wavL, wavR, ac.sampleRate) : encodeWav24(wavL, wavR, ac.sampleRate), "wav", true);
}
if (mediaRec && mediaRec.state !== "inactive") { try { mediaRec.stop(); } catch (e) {} mediaRec = null; }
}
}
function quickToggleVideo(withAudio) { ensureDrawer(); if (!recording) { mode = withAudio ? "dual" : "visual"; toggleRec(); return recording; } toggleRec(); return false; }
function quickToggleWav() { ensureDrawer(); if (!recording) { mode = "wav24"; toggleRec(); return recording; } toggleRec(); return false; }
function quickCapturePng() { if (cfg && cfg.getCanvas) exportHdFrame(cfg.getCanvas(), cfg.slug, cfg.toast); }
return {
register: (o) => { cfg = o; },
ensureDefault: (o) => { if (!cfg) cfg = o; },
open: () => { ensureDrawer(); backdrop.style.display = "block"; drawer.style.display = "flex"; startMeter(); },
shouldStamp,
isRecordingVideo: () => recording && (mode === "dual" || mode === "visual"),
isRecordingWav: () => recording && (mode === "wav24" || mode === "wav32"),
toggleVideo: quickToggleVideo, toggleWav: quickToggleWav, capturePng: quickCapturePng
};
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

function createStudioPercBuffer(ac, channels, seconds) {
// Studio Velvet-Transient Percussion Buffer (used ONLY for short 25-140ms snare/clap/hat hits, NEVER looped continuously)
// Sparse decorrelated velvet impulses shaped cleanly through a 320Hz..8.6kHz silky studio curve — zero drone, zero fizz!
const sr = (ac && ac.sampleRate) || 44100;
const ch = channels || 1;
const len = Math.max(1024, Math.floor(sr * (seconds || 1.2)));
const buf = ac.createBuffer(ch, len, sr);
for (let c = 0; c < ch; c++) {
const d = buf.getChannelData(c);
let s = (0x51A7F3B1 ^ ((c + 1) * 0x9E3779B9)) >>> 0;
let hp = 0, prevIn = 0, lp1 = 0, lp2 = 0;
for (let i = 0; i < len; i++) {
s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
// Sparse velvet impulse density (~35% non-zero +-1 impulses) -> ultra-crisp studio transient without harsh white hiss
const r = s >>> 16;
const v = (r < 11400) ? 1.0 : ((r > 54100) ? -1.0 : 0.0);
const h = v - prevIn + 0.89 * hp; prevIn = v; hp = h;
lp1 += 0.44 * (h - lp1);
lp2 += 0.52 * (lp1 - lp2);
d[i] = Math.tanh(lp2 * 1.15) * 0.72;
}
}
return buf;
}
const createHarmonicPercBuffer = createStudioPercBuffer;
function createBinauralHallIR(ac, durSec, decayExp) {
// TRUE STUDIO VELVET-NOISE BINAURAL CONVOLVER IR (Karjalainen / Valimaki Studio Reverb Algorithm)
// Frequency-flat sparse +-1 velvet impulses + early lateral binaural reflections + silky 2-pole air absorption.
// ZERO metallic sine ringing, ZERO robotic comb-filter corruption, ZERO static hiss!
const sr = (ac && ac.sampleRate) || 44100;
const dur = Math.max(0.45, Math.min(4.8, durSec || 2.4));
const dec = Math.max(1.4, Math.min(4.2, decayExp || 2.3));
const len = Math.floor(sr * dur);
const ir = ac.createBuffer(2, len, sr);
const grid = Math.max(12, Math.floor(sr / 1850)); // ~1,850 silky velvet reflections/sec per channel
const taps = [0.008, 0.015, 0.023, 0.032, 0.044, 0.058, 0.073];
for (let c = 0; c < 2; c++) {
const d = ir.getChannelData(c);
let rng = (0x243F6A88 ^ ((c + 1) * 0x85EBCA6B)) >>> 0;
// 1. Binaural early lateral wall reflections (slightly offset L/R for genuine 3D concert spaciousness)
for (let t = 0; t < taps.length; t++) {
const idx = Math.min(len - 1, Math.floor(taps[t] * (c === 0 ? 1.0 : 1.08) * sr));
d[idx] += 0.28 * Math.pow(0.75, t) * (((t + c) % 2 === 0) ? 1 : -0.85);
}
// 2. Decorrelated Velvet-Noise diffuse tail (one random +-1 impulse per grid window)
const preSmp = Math.floor(sr * 0.014);
for (let g = preSmp; g + grid < len; g += grid) {
rng = (Math.imul(rng, 1664525) + 1013904223) >>> 0;
const offset = rng % grid;
const sign = (rng & 0x10000) ? 1 : -1;
const pos = g + offset;
const u = (pos - preSmp) / Math.max(1, len - preSmp);
const env = Math.pow(1 - u, dec) * Math.exp(-u * 1.9);
d[pos] += sign * env * 0.62;
}
// 3. Smooth 2-pole acoustic air damping (high frequencies decay naturally like warm stone/wood halls)
let lp1 = 0, lp2 = 0;
for (let i = 0; i < len; i++) {
const u = i / len;
const coeff = Math.max(0.08, 0.42 * (1 - u * 0.72));
lp1 += coeff * (d[i] - lp1);
lp2 += coeff * (lp1 - lp2);
d[i] = Math.max(-0.95, Math.min(0.95, lp2 * 1.35));
}
}
return ir;
}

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
// Pure harmonic vocal tract (zero white-noise breath static)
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
// Clean octave-soft harmonic air shimmer (zero white noise)
const br = ac.createOscillator(), brG = ac.createGain(); br.type = 'sine'; br.frequency.setValueAtTime(clampFreq(freq * 2, 'melodic'), now); brG.gain.value = 0.06; br.connect(brG).connect(voiceSrc);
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
o1.start(now); o2.start(now); vib.start(now); br.start(now);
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
noiseBuf = createHarmonicPercBuffer(ac, 2, 1.5);
sumBus = ac.createGain(); sumBus.gain.value = 0.46;
const hpf = ac.createBiquadFilter(); hpf.type = "highpass"; hpf.frequency.value = 36; hpf.Q.value = 0.7071;
const warmShelf = ac.createBiquadFilter(); warmShelf.type = "lowshelf"; warmShelf.frequency.value = 110; warmShelf.gain.value = 1.5;
const deHarsh = ac.createBiquadFilter(); deHarsh.type = "peaking"; deHarsh.frequency.value = 3100; deHarsh.Q.value = 1.25; deHarsh.gain.value = -2.8;
masterFilter = ac.createBiquadFilter(); masterFilter.type = "lowpass"; masterFilter.frequency.value = 10800; masterFilter.Q.value = 0.7071;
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
sumBus.connect(hpf).connect(warmShelf).connect(deHarsh).connect(masterFilter).connect(limiter).connect(masterGain).connect(analyser).connect(ac.destination);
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
const body = ac.createOscillator(), bg = ac.createGain();
body.type = "triangle"; body.frequency.setValueAtTime(215, t); body.frequency.exponentialRampToValueAtTime(128, t + 0.055);
bg.gain.setValueAtTime(0.001, t); bg.gain.linearRampToValueAtTime(0.24 * vel, t + 0.004); bg.gain.exponentialRampToValueAtTime(0.0008, t + 0.11);
body.connect(bg).connect(sumBus); body.start(t); body.stop(t + 0.13);
const n = ac.createBufferSource(); n.buffer = noiseBuf;
const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1320; bp.Q.value = 1.6;
const g = ac.createGain(); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.14 * vel, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.09);
n.connect(bp).connect(g).connect(sumBus); n.start(t, (t % 0.7)); n.stop(t + 0.11);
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
trigPadChord(ts, chordDeg, sixteenth * genome.steps * 1.95);
if (vocalEng && vocalEng.isEnabled()) vocalEng.singNote(degreeToMidi(genome, chordDeg + 2, 1));
}
// Engaging syncopated studio groove from Bar 0 (zero boring empty intros!)
const grooveScale = barIdx === 0 ? 0.82 : 1.0;
if (genome.kickPat[stIdx]) trigKick(ts, (0.82 + energy * 0.18) * grooveScale);
if (genome.snarePat[stIdx]) trigSnare(ts, (0.72 + energy * 0.24) * grooveScale);
if (genome.hatPat[stIdx]) trigHat(ts, (stIdx % 2 === 0 ? 0.82 : 0.48) * (0.65 + energy * 0.32), Math.sin(stIdx * 0.75 + barIdx) * 0.72);
if (genome.kickPat[stIdx] || genome.percPat[stIdx]) {
const bStep = stIdx % 8 === 6 ? 4 : (stIdx % 8 === 3 ? 2 : 0);
trigBass(ts, degreeToMidi(genome, chordDeg + bStep, 0), sixteenth * 2.4, (0.78 + energy * 0.22) * grooveScale);
}
if (genome.arpPat[stIdx]) {
const mDeg = chordDeg + genome.motif[(stIdx + barIdx * 2) % genome.motif.length];
trigSynth(ts, degreeToMidi(genome, mDeg, turbo > 0.35 || stIdx % 4 === 2 ? 1 : 0), sixteenth * 2.2, 0.72 + energy * 0.24, Math.cos(stIdx * 0.85 + barIdx) * 0.80);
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
reroll() { genome = createMusicGenome(scope); bar = 0; step = 0; if (ac && delayL && delayR) { const dt = Math.min(0.65, (60 / genome.bpm) * 0.75); delayL.delayTime.setTargetAtTime(dt, ac.currentTime, 0.04); delayR.delayTime.setTargetAtTime(dt * 0.5, ac.currentTime, 0.04); } return genome; },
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
{ label:"01 Safe Acoustics", title:"Zero-Noise Studio Acoustics & Warm Mastering (v0.141)", body:"Zero white-noise hiss across the entire platform. Pure harmonic metallic percussion, 36 Hz sub-rumble HPF, +1.5 dB warm low-shelf @ 110 Hz, -2.8 dB de-harsh notch @ 3.1 kHz, 10.8 kHz analog air LPF, and -2.0 dBFS studio limiter.", spec:"38 Hz HPF · De-Harsh 3.1kHz · Safe Pitch Clamp" },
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
return { version: ENGINE_VERSION, MODES, RHYTHMS, TIMBRES, VOCAL_STYLES, clampFreq, clampMidi, midiToFreq, euclidean, createStudioPercBuffer, createHarmonicPercBuffer, createBinauralHallIR, createMusicGenome, degreeToMidi, createVocalEngine, createSession, openInfo };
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
function rgbStr(rgb, a) {
if (!Array.isArray(rgb)) return rgbaHex(rgb, a === undefined ? 1 : a);
return a === undefined ? `rgb(${rgb[0]},${rgb[1]},${rgb[2]})` : `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${Number(a).toFixed(3)})`;
}
function createStudioVariation(appId) {
if (appId === "orpheon-hall") {
const s = createSeed(), r = mulberry32(s.num ^ 0x51A7F3);
const themes = [
{ name:"Gilded Amber & Sapphire", p1:[242,189,98], p2:[94,178,255], p3:[255,122,146], bg1:[8,9,15], bg2:[20,18,32] },
{ name:"Champagne & Emerald Hall", p1:[236,200,126], p2:[72,214,178], p3:[164,142,255], bg1:[7,11,14], bg2:[16,26,30] },
{ name:"Rosewood & Copper Dome", p1:[246,154,108], p2:[224,198,112], p3:[122,172,248], bg1:[11,8,13], bg2:[26,17,24] },
{ name:"Cobalt Symphony & Gold", p1:[108,184,255], p2:[245,196,104], p3:[192,132,252], bg1:[6,9,17], bg2:[15,22,38] },
{ name:"Obsidian Violet & Ivory", p1:[188,142,255], p2:[244,212,146], p3:[88,214,224], bg1:[9,8,16], bg2:[21,17,34] }
];
const pick = window.PRIOVEX_RNG.pickItem(themes, "orpheon_theme");
const pts = [];
for (let i = 0; i < 64; i++) pts.push({ a: r() * 6.283, r: 0.12 + r() * 0.44, spd: (0.12 + r() * 0.38) * (r() > 0.5 ? 1 : -1), sz: 1.2 + r() * 2.4, ph: r() * 6.283, ci: i % 3 });
return {
hash: s.hash, studioTheme: pick.name, harmony: pick.name,
palette: { bg1: pick.bg1, bg2: pick.bg2, p1: pick.p1, p2: pick.p2, p3: pick.p3 },
particles: pts, ribCount: 12 + Math.floor(r() * 7), canopyRings: 5 + Math.floor(r() * 4),
chladniN: 2 + Math.floor(r() * 5), spinDir: r() > 0.5 ? 1 : -1, swayAmp: 0.04 + r() * 0.05
};
}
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
{ label:"01 12 Worlds", title:"Zero-Bias 12-World Color Grammar (v0.141)", body:"Full 360° dark-luxury spectrum across 12 curated palettes with 3-step anti-repeat cryptographic memory.", spec:"12 Color Worlds · PRIOVEX_RNG Anti-Repeat" },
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
return { version: ENGINE_VERSION, WORLDS, GEOMETRIES, createSeed, createStudioVariation, createStarfield, renderStarryDust, render, openInfo, rgbStr };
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
const bgTop = theme === "spruce" ? "#5c2f0e" : (theme === "guofeng" ? "#1d1410" : (theme === "siam" ? "#181028" : (theme === "phonk" ? "#240a1e" : (theme === "nullspace" ? "#1b0d30" : "#0b1a36"))));
bg.addColorStop(0, bgTop); bg.addColorStop(1, "#04060e"); ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
if (theme === "guofeng") {
window.PRIOVEX_LUMAVEX.renderStarryDust(ctx, w, h, 0.03, 0.25, { p1: "#e5b96f", p2: "#4fd1a5", p3: "#d93829" }, miniStars, cx, cy * 0.7);
ctx.fillStyle = "rgba(229,185,111,0.85)"; ctx.beginPath(); ctx.arc(cx, h * 0.34, 16, 0, Math.PI * 2); ctx.fill();
ctx.strokeStyle = "rgba(229,185,111,0.55)"; ctx.lineWidth = 1.6;
for (let m = 0; m < 3; m++) { ctx.beginPath(); for (let x = 0; x <= w; x += 8) { const y = h * (0.64 + m * 0.12) - Math.sin((x / w) * 6 + m * 2 + t * 0.2) * 16; x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
return;
}
if (theme === "orpheon") {
ctx.save(); ctx.globalCompositeOperation = "lighter";
for (let r = 0; r < 5; r++) {
ctx.strokeStyle = r % 2 === 0 ? "rgba(242,189,98,0.55)" : "rgba(103,200,255,0.44)";
ctx.lineWidth = 1.4;
ctx.beginPath(); ctx.arc(cx, h * 0.88, 28 + r * 20, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
}
for (let i = 0; i < 7; i++) {
const a = (i / 6) * Math.PI + Math.sin(t * 0.9 + i) * 0.08;
const ox = cx + Math.cos(a) * (w * 0.34), oy = h * 0.72 - Math.sin(a) * (h * 0.44);
ctx.fillStyle = i % 2 === 0 ? "#f2bd62" : "#67c8ff";
ctx.beginPath(); ctx.arc(ox, oy, 4.2 + Math.sin(t * 3 + i) * 1.2, 0, 6.28); ctx.fill();
}
ctx.restore();
return;
}
if (theme === "siam") {
ctx.fillStyle = "#ffe8a3"; ctx.beginPath(); ctx.arc(w * 0.24, h * 0.26, 12, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = "#101024"; ctx.beginPath(); ctx.arc(w * 0.24 + 5, h * 0.26 - 2, 10.5, 0, Math.PI * 2); ctx.fill();
ctx.strokeStyle = "#00f0ff"; ctx.lineWidth = 1.6;
for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(cx + i * 10, h * 0.44); ctx.lineTo(cx + i * w * 0.36, h); ctx.stroke(); }
ctx.strokeStyle = "#ffb800"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, h * 0.70, 15 + Math.sin(t * 5) * 4, 0, Math.PI * 2); ctx.stroke();
ctx.strokeStyle = "#ff2e88"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(cx, h * 0.70, 24 + Math.cos(t * 4) * 3, 0, Math.PI * 2); ctx.stroke();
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
modal.innerHTML = `<div style="width:min(540px,100%);max-height:85vh;overflow-y:auto;background:linear-gradient(155deg,#0d1628 0%,#060b16 100%);border:1px solid rgba(56,189,248,0.34);border-radius:18px;padding:22px;color:#e6f3ff;box-shadow:0 24px 64px rgba(0,0,0,0.75);"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;"><strong style="font-size:0.95rem;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;">Legal, Intellectual Property &amp; Disclaimers</strong><button type="button" id="pvxLegalClose" style="background:rgba(15,23,42,0.9);border:1px solid rgba(148,163,184,0.28);color:#e2e8f0;border-radius:999px;padding:5px 12px;font-size:0.78rem;font-weight:700;cursor:pointer;">✕ Close</button></div><div style="font-size:0.83rem;line-height:1.62;color:#cbd5e1;display:flex;flex-direction:column;gap:11px;"><p><strong style="color:#f8fafc;">1. Ownership &amp; Copyright:</strong> &copy; 2026 PRIOVEX&trade; / PRIOVEX | LABS&trade;. All rights reserved worldwide. VEXORA&trade; v${ENGINE_VERSION}, LUMAVEX&trade; v${ENGINE_VERSION}, Orpheon Hall, Guofeng Portal, Siam Voltage, PrioPhonk, Aether, Nullspace, Pulse Drift, Velvet Voltage, The Sunken Nave, Night Current, Inside the Spruce, and all source code remain exclusive property of PRIOVEX.</p><p><strong style="color:#f8fafc;">2. Safety &amp; Non-Advisory:</strong> Use comfortable listening volume and stop if you experience light sensitivity. Financial tools at markets.priovex.app are strictly informational. See <a href="./privacy.html" style="color:#38bdf8;text-decoration:underline;">Privacy Policy</a>.</p></div></div>`;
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
async function bootCore() {
let _pressedEl = null;
document.addEventListener("touchstart", (e) => { const h = e.target && e.target.closest && e.target.closest("button, a, [role='button']"); if (h) window.PRIOVEX_HAPTICS.trigger("tap"); }, { passive: true });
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
window.PRIOVEX_FULL_TOUCH.init();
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

const hasAppRec = !!document.querySelector("#recBtn, #recStudioDrawerBtn, #btn-rec-top");
if (!hasAppRec) {
const rBtn = document.createElement("button"); rBtn.type = "button"; rBtn.className = "pvx-core-btn";
rBtn.style.cssText = "border-color:rgba(251,113,133,0.58);color:#fecdd3;";
rBtn.innerHTML = "&#9679; Rec"; rBtn.title = "Open Full Universal Rec Studio";
rBtn.onclick = () => window.PRIOVEX_VIDEO_ENGINE.openUniversalRecorder(appId);
group.appendChild(rBtn);
}

const toolsBtn = document.createElement("button"); toolsBtn.type = "button"; toolsBtn.className = "pvx-core-btn";
toolsBtn.setAttribute("data-pvx-mav-toggle", "1"); toolsBtn.innerHTML = "&#127898;";
toolsBtn.title = "Master Audio, Haptics, Share, Guide, Fullscreen & Language";
group.appendChild(toolsBtn);

const xBtn = document.createElement("button"); xBtn.type = "button"; xBtn.className = "pvx-core-btn pvx-exit-btn";
xBtn.innerHTML = "&#10005; Exit"; xBtn.title = "Quick Exit (Alt+X)";
xBtn.onclick = () => { window.PRIOVEX_HAPTICS.trigger("tap"); exitToHub(EXIT_HREF); };
group.appendChild(xBtn);

if (slot) slot.appendChild(group); else document.body.appendChild(group);
}
}

    // Mount Refined Master Audio & Video Control Popover (shared by Apps, Games & Playground)
    function ensureMasterAvPop(appSlug) {
let pop = document.getElementById("pvxMasterAvPop");
if (pop) return pop;
pop = document.createElement("div");
pop.id = "pvxMasterAvPop";
pop.setAttribute("role", "dialog");
pop.setAttribute("aria-label", "Studio Audio, Video and Utility Controls");
pop.innerHTML =
'<div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(56,189,248,0.22);padding-bottom:7px;">' +
'<span style="font-family:ui-monospace,monospace;font-size:10px;font-weight:900;letter-spacing:0.12em;color:#38bdf8;">MASTER AUDIO &amp; STUDIO TOOLS</span>' +
'<button type="button" id="pvxMavClose" style="background:none;border:none;color:#94a3b8;font-size:14px;font-weight:800;cursor:pointer;">&#10005;</button>' +
'</div>' +
'<div style="display:flex;align-items:center;gap:8px;">' +
'<button type="button" class="pvx-ma-mute on" data-pvx-master-mute aria-pressed="true">&#128266;</button>' +
'<span class="pvx-ma-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
'<div style="flex:1;"><div class="pvx-mav-top"><span>MASTER VOLUME</span><strong data-pvx-master-vol-lbl>96%</strong></div><input type="range" min="0" max="100" value="96" data-pvx-master-vol /></div>' +
'</div>' +
'<div class="pvx-mav-row"><div class="pvx-mav-top"><span>WARM TONE FILTER</span><strong data-pvx-master-tone-lbl>20.0 kHz</strong></div><input type="range" min="0" max="100" value="100" data-pvx-master-tone /></div>' +
'<div class="pvx-mav-row"><div class="pvx-mav-top"><span>BINAURAL BASS WARMTH</span><strong data-pvx-master-warm-lbl>+0.0 dB</strong></div><input type="range" min="0" max="40" value="0" data-pvx-master-warm /></div>' +
'<div class="pvx-mav-row"><div class="pvx-mav-top"><span>STAGE BRIGHTNESS</span><strong data-pvx-vid-bright-lbl>100%</strong></div><input type="range" min="75" max="130" value="100" data-pvx-vid-bright /></div>' +
'<div class="pvx-mav-row"><div class="pvx-mav-top"><span>COLOR RICHNESS</span><strong data-pvx-vid-sat-lbl>100%</strong></div><input type="range" min="70" max="145" value="100" data-pvx-vid-sat /></div>' +
'<div class="pvx-mav-grid">' +
'<button type="button" class="pvx-core-btn" id="pvxMavRecBtn" style="justify-content:center;border-color:rgba(251,113,133,0.62);color:#fecdd3;">&#9679; Full Rec Studio</button>' +
'<button type="button" class="pvx-core-btn pvx-share-btn" data-pvx-share="' + escHtml(appSlug || "") + '" style="justify-content:center;">&#8599; Share</button>' +
'<button type="button" class="pvx-core-btn" data-pvx-haptics="1" style="justify-content:center;">&#128243; Haptics: ON</button>' +
'<button type="button" class="pvx-core-btn" data-pvx-fullscreen style="justify-content:center;">&#x26F6; Fullscreen</button>' +
'<button type="button" class="pvx-core-btn" id="pvxMavGuideBtn" style="justify-content:center;">? Guide</button>' +
'<button type="button" class="pvx-core-btn pvx-score-btn" data-pvx-scores="' + escHtml(appSlug || "heat") + '" style="justify-content:center;">&#127942; Rankings</button>' +
'</div>' +
'<div id="pvxMavLangRow" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:4px;border-top:1px solid rgba(255,255,255,0.08);"><span style="font-size:10px;color:#94a3b8;font-family:ui-monospace,monospace;">LANGUAGE</span></div>';
document.body.appendChild(pop);
pop.querySelector("#pvxMavLangRow").appendChild(window.PRIOVEX_I18N.buildLangSelect());
pop.querySelector("#pvxMavClose").addEventListener("click", () => pop.classList.remove("open"));
pop.querySelector("#pvxMavRecBtn").addEventListener("click", () => { pop.classList.remove("open"); window.PRIOVEX_VIDEO_ENGINE.openUniversalRecorder(appSlug); });
pop.querySelector("#pvxMavGuideBtn").addEventListener("click", () => { pop.classList.remove("open"); if (window.PRIOVEX_HUB && window.PRIOVEX_HUB.openTutorial) window.PRIOVEX_HUB.openTutorial(); });
document.addEventListener("click", (ev) => {
if (!pop.contains(ev.target) && !ev.target.closest("[data-pvx-mav-toggle]")) pop.classList.remove("open");
});
window.PRIOVEX_HAPTICS.syncButtons();
return pop;
}

    // Bind global master audio & video input events cleanly via delegation
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-pvx-master-mute]")) { e.preventDefault(); e.stopPropagation(); window.PRIOVEX_MASTER_AUDIO.toggleMute(); return; }
      if (e.target.closest("[data-pvx-vid-fps]")) { e.preventDefault(); e.stopPropagation(); window.PRIOVEX_VIDEO_ENGINE.toggleFpsMode(); return; }
      const mav = e.target.closest("[data-pvx-mav-toggle]");
      if (mav) { e.preventDefault(); e.stopPropagation(); const p = ensureMasterAvPop(appId || "studio"); p.classList.toggle("open"); window.PRIOVEX_MASTER_AUDIO.syncUI(); window.PRIOVEX_VIDEO_ENGINE.applyVisualGrade(); }
    });
    document.addEventListener("input", (e) => {
      const t = e.target;
      if (t.hasAttribute("data-pvx-master-vol")) window.PRIOVEX_MASTER_AUDIO.setVolume(Number(t.value) / 100);
      else if (t.hasAttribute("data-pvx-master-tone")) window.PRIOVEX_MASTER_AUDIO.setTone(Number(t.value) / 100);
      else if (t.hasAttribute("data-pvx-master-warm")) window.PRIOVEX_MASTER_AUDIO.setWarmth(Number(t.value) / 10);
      else if (t.hasAttribute("data-pvx-vid-bright")) window.PRIOVEX_VIDEO_ENGINE.setBrightness(Number(t.value));
      else if (t.hasAttribute("data-pvx-vid-sat")) window.PRIOVEX_VIDEO_ENGINE.setSaturation(Number(t.value));
    });
    window.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA")) return;
      if ((e.key === "m" || e.key === "M") && !e.ctrlKey && !e.metaKey && !e.altKey) window.PRIOVEX_MASTER_AUDIO.toggleMute();
    });

    // Mount Main-Screen Master Audio Strip on Hub pages (#pvxHubMasterMount) OR Floating Master Pill inside Apps/Games/PG!
    const hubMasterMount = document.getElementById("pvxHubMasterMount");
if (hubMasterMount && !document.getElementById("pvxHubMasterStrip")) {
hubMasterMount.innerHTML =
'<div id="pvxHubMasterStrip" role="region" aria-label="Main Screen Master Audio and Shuffle Controls">' +
'<div class="pvx-ma-grp">' +
'<span class="pvx-ma-kicker">MASTER AUDIO</span>' +
'<button type="button" class="pvx-ma-mute on" data-pvx-master-mute aria-pressed="true">&#128266;</button>' +
'<span class="pvx-ma-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
'<label class="pvx-ma-sl-wrap"><span>VOL</span><input type="range" class="pvx-ma-sl" min="0" max="100" value="96" data-pvx-master-vol aria-label="Master Volume" /><strong data-pvx-master-vol-lbl>96%</strong></label>' +
'<label class="pvx-ma-sl-wrap"><span>TONE</span><input type="range" class="pvx-ma-sl" min="0" max="100" value="100" data-pvx-master-tone aria-label="Master Tone Filter" /><strong data-pvx-master-tone-lbl>20.0 kHz</strong></label>' +
'</div>' +
'<div class="pvx-ma-grp">' +
'<button type="button" class="pvx-core-btn" id="pvxHubShuffleBtn" style="border-color:rgba(245,166,66,0.65);background:linear-gradient(135deg,rgba(245,166,66,0.22),rgba(168,85,247,0.22));color:#fef08a;" title="Launch a random PRIOVEX Studio, Game, or Instrument">&#127922; Shuffle &amp; Play</button>' +
'<button type="button" class="pvx-core-btn" data-pvx-haptics="1" title="Toggle Haptic Feedback">&#128243; Haptics: ON</button>' +
'<button type="button" class="pvx-core-btn" id="pvxHubSfxBtn" aria-pressed="false" title="Toggle Tactile Click Sound">SFX: OFF</button>' +
'</div>' +
'</div>';
const sfxB = document.getElementById("pvxHubSfxBtn");
if (sfxB) sfxB.addEventListener("click", () => {
const on = window.PRIOVEX_TACTILE.setAudio(!window.PRIOVEX_TACTILE.isAudioOn());
sfxB.setAttribute("aria-pressed", String(on)); sfxB.classList.toggle("on", on); sfxB.textContent = on ? "SFX: ON" : "SFX: OFF";
});
const shufB = document.getElementById("pvxHubShuffleBtn");
if (shufB) shufB.addEventListener("click", () => {
window.PRIOVEX_HAPTICS.trigger("shuffle");
const pgFiles = ["pg-resonance.html","pg-chord-loom.html","pg-polyring.html","pg-gravity-well.html","pg-monolith.html","pg-flux.html","pg-pendulum-wave.html","pg-sonic-atlas.html"];
let pool = (FALLBACK_REGISTRY.apps || []).concat(FALLBACK_REGISTRY.games || []).map((x) => x.file).concat(pgFiles);
if (/games\.html$/i.test(PATHNAME)) pool = (FALLBACK_REGISTRY.games || []).map((x) => x.file);
else if (/playground\.html$/i.test(PATHNAME)) pool = pgFiles;
const pick = window.PRIOVEX_RNG.pickItem(pool, "hub_shuffle_launch");
if (pick) window.location.href = "./" + pick;
});
} else if (appId && appId !== "hub") {
const floatVoc = document.getElementById("pvxStudioVocalBtn");
if (hasUnifiedBar) {
const ubR = document.querySelector("#pvxUnifiedBar .ub-r");
if (floatVoc && ubR) {
floatVoc.style.cssText = "position:static;height:30px;padding:0 9px;font-size:10.5px;border-radius:999px;box-shadow:none;flex-shrink:0;";
ubR.insertBefore(floatVoc, ubR.querySelector("[data-pvx-master-mute]") || ubR.lastElementChild);
}
} else if (floatVoc) {
const grp = document.querySelector("#priovexCoreSlot .pvx-core-slot-group");
if (grp) {
floatVoc.classList.add("pvx-core-btn");
floatVoc.style.cssText = "position:static;height:30px;padding:0 10px;font-size:10.5px;border-radius:999px;box-shadow:none;flex-shrink:0;";
grp.insertBefore(floatVoc, grp.firstChild);
}
}
}
window.PRIOVEX_MASTER_AUDIO.syncUI();
    window.PRIOVEX_MASTER_AUDIO.startMeterLoop();
    window.PRIOVEX_VIDEO_ENGINE.applyVisualGrade();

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
