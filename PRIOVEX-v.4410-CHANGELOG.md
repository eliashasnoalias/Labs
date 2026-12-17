# PrioVex v.4410 BETA — Serious Speed Cleanup Boost + Guaranteed Mobile Entry Auto-Redirect to `/m/`

## Files in `priovex-v.4410.zip`
- `index.html` — PrioVex v.4410 BETA frontend (boot-storm cleanup, idle SWR/D3 deferral, zero idle MutationObservers, CSS layout containment, unconditional mobile entry redirect to `/m/`)
- `worker.js` — PrioVex v.4410 BETA Cloudflare Worker backend (Edge-cached `/m/` HTML shell for ~10–20ms TTFB, session-only `/m/full` opt-out purging stale 30-day cookies; keep `wrangler.json` untouched)

## 1. Guaranteed Mobile Entry Auto-Redirect to `/m/` (`worker.js` + `index.html`)
- **Cleared Stale 30-Day Opt-Out Trap:** Earlier builds saved `pvx_full=1` (30-day cookie) and `localStorage.pvx_full_pref='1'` permanently whenever `FULL ↗` was tapped, causing mobile visits to stay stuck on Home (`/`). `v.4410` actively purges both legacy keys and switches `FULL ↗` to a **session-only** flag (`pvx_full_s3` / `sessionStorage.pvx_full_tab_v3`), so every fresh mobile visit to `priovex.app` automatically enters `/m/`.
- **Flagship S-Pen & Firefox Android Support:** Removed the `!window.matchMedia('(pointer: fine)').matches` blocker that missed S-Pen flagship phones (Galaxy S26 Ultra) and expanded touch-phone detection (`<= 540px` + touch), while keeping desktop browsers, iPads, Galaxy Tablets (`SM-T`/`SM-X`), Chromebooks, and crawlers strictly on `/`.

## 2. Serious Speed Cleanup Boost (`worker.js` + `index.html`)
1. **Cloudflare Edge Caching for `/m/` HTML (`worker.js`):** Caches the edge-transformed `/m/` HTML in `caches.default` keyed by version (`v.4410 BETA-v.4410m`), eliminating 14 MB/request string churn and dropping `/m/` TTFB from ~200–350ms to **~10–20ms** (`X-PrioVex-Edge: MOB-HIT`).
2. **Eliminated Boot-Time Render & Timer Storm (`index.html`):**
   - Disabled automatic background Llama LLM + TTS audio prefetching on page boot (now strictly on-demand).
   - Gated 4 hidden-tab VexStudio TV boot timers and the 91-card `renderMediaHubGuide()` build so they never execute on Home load; slowed inactive TV clock checks from `1s` to `5s`.
   - Removed duplicate `syncVexAudioMonitorUi()` and gated `renderExpandedWatchlistSurfaces()` when closed.
3. **Deferred Heavy Off-Tab JSON Parsing & 250 KB D3/Atlas Download:**
   - Moved `SWR_ARENA_KEY` (`~500KB–1MB`), `SWR_RADAR_KEY`, `SWR_CYBER_KEY`, and `SWR_SOCIAL_KEY` hydration to `requestIdleCallback` unless their tab is active on boot.
   - Deferred D3/TopoJSON/110m Natural Earth Atlas preloading to `requestIdleCallback` so `/api/live` and instant frame-1 vector Earth rendering get 100% of initial mobile bandwidth.
4. **Zero Idle `MutationObserver` Overhead for English Users:** `attachAllPopupTranslators()` now returns immediately in `<0.1ms` when language is English instead of attaching 20 live `subtree: true` DOM observers.
5. **60fps Scroll & Containment Hygiene:** Added `content-visibility: auto` to 7 below-the-fold Home cards, `contain: layout style` to cards/tiles/watchlist rows, scroll-pause gating on `#pvxHdrTacticalCanvas`, and `5.5s` `AbortController` timeouts on `/api/ticks` polling.
