# PrioVex v.4379 BETA — Stocktwits 3D Chart Pill, Social-Media Chart Share Header, Full Global Commodities & Audit Cleanup

## Files in `priovex-v.4379.zip`
- `index.html` — PrioVex v.4379 BETA frontend (all 5 `<script>` blocks verified error-free by strict JS lexer)
- `worker.js` — PrioVex v.4379 BETA Cloudflare Worker backend (dynamic social OG meta tags for shared `/charts?symbol=...`, expanded commodities feed, instant `no-cache, must-revalidate` HTML refresh; keep your existing `wrangler.json` untouched)

## What's New & Fixed in v.4379 BETA
1. **Stylized 3D Stocktwits Link Pill on Charts (`https://www.stocktwits.com/Priovex`):**
   - Added a tactile subtle-3D Stocktwits link pill (`.pvx-st-pill` with emerald/cyan highlight bevel and bull-trend icon) on both the **Charts Workspace bar** (`#tabCharts`) and every **Pro Chart header** (`#tearCard`), plus a matching link in the Home footer.
2. **Refined Desktop-First Slogan Architecture:**
   - Header sub-slogan: `DESKTOP-FIRST QUANTITATIVE MARKET INTELLIGENCE` (beside the `.4379` + `OPTIMIZED FOR DESKTOP` badge).
   - Home banner headline merged cleanly: `Built for Desktop Precision • Advanced Technical Charting & Options GEX • Institutional Research, Smart Alerts & Auditable Quant Traders • Live Community on Stocktwits ↗`.
3. **Filled Out Global Commodities Tab (Zero Empty Slots in Every View):**
   - Expanded `worker.js` + `renderHomeMetalsCard()` so every category renders an exact symmetrical **8 live instruments** (`4×2` in `ALL`, `4×2` full-width when viewing a single tab — eliminating the 2 empty right-hand columns on `METALS`, `ENERGY`, `AGS`, and `ETFS`):
     - **Metals & Critical Minerals (8):** Gold (`GC=F`), Silver (`SI=F`), Copper (`HG=F`), Platinum (`PL=F`), Palladium (`PA=F`), Aluminum (`ALI=F`), Uranium (`URA`), Lithium (`ALB`).
     - **Energy & LNG Benchmarks (8):** WTI Crude (`CL=F`), Brent (`BZ=F`), Nat Gas (`NG=F`), Gasoline (`RB=F`), Heat Oil (`HO=F`), Global LNG (`LNG`), Oil Fund (`USO`), Energy Idx (`XLE`).
     - **Agricultural & Livestock (8):** Corn (`ZC=F`), Wheat (`ZW=F`), Soybeans (`ZS=F`), Coffee (`KC=F`), Cocoa (`CC=F`), Sugar (`SB=F`), Cotton (`CT=F`), Live Cattle (`LE=F`).
     - **Commodity ETFs (8):** `GLD`, `SLV`, `USO`, `UNG`, `DBA`, `PDBA`, `URA`, `MOO`.
4. **Social-Media-Ready Chart Share Header + Interactive Backlink:**
   - Upgraded the `1280px` PNG share card with a radial-lit studio header featuring the metallic **PRIOVEX** hexagon emblem, bold `$TICKER`, live price & emerald/crimson `%` pill, branded **`PRIOVEX`** wordmark, prominent **`priovex.app · stocktwits.com/Priovex`** backlink pill, and bottom live URL bar (`priovex.app/charts?...`).
   - Added a one-tap **`▲ STOCKTWITS`** share button right inside `#chartShareModal` alongside **`𝕏 POST X`**.
   - Upgraded `worker.js` to serve dynamic Open Graph / Twitter Card `<meta>` titles and descriptions whenever a shared `/charts?symbol=...` link is posted on Stocktwits, X, Discord, or iMessage.
5. **Debug, Speed & Dead-Code Audit:**
   - Removed dead Audio Lab prompt JS, dead `postMessage` meter listener, and obsolete `switchTab` wrapper now that Audio Lab lives at `labs.priovex.app`.
   - Passed strict JS lexer verification across all 5 `<script>` blocks in `index.html` and all of `worker.js` (`0` syntax errors, `0` duplicate DOM IDs, `0` duplicate functions, `0` missing handlers).
