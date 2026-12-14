/* ============================================================================
 * PRIOVEX | LABS — Universal Core, VEXORA™ + LUMAVEX™ + Smart IP I18N (v0.10)
 * 10-Language Platform & Control Translation · Universal Exit & Fullscreen
 * ============================================================================ */
(function () {
  "use strict";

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
    function pickIndex(len, scopeKey) {
      if (!len || len <= 1) return 0;
      const storeKey = scopeKey ? ("pvx_last_idx_" + scopeKey) : null;
      let prev = -1;
      if (storeKey) { try { const v = sessionStorage.getItem(storeKey); if (v !== null) prev = parseInt(v, 10); } catch (e) {} }
      let idx = u32() % len;
      if (idx === prev) idx = (idx + 1 + (u32() % Math.max(1, len - 1))) % len;
      if (storeKey) { try { sessionStorage.setItem(storeKey, String(idx)); } catch (e) {} }
      return idx;
    }
    function pickItem(arr, scopeKey) { return (Array.isArray(arr) && arr.length) ? arr[pickIndex(arr.length, scopeKey)] : null; }
    return { u32, float01, pickIndex, pickItem };
  })();

  const FALLBACK_REGISTRY = {"hubVersion": "0.10", "brand": {"name": "PRIOVEX | LABS", "url": "./index.html", "canonicalOrigin": "https://labs.priovex.app", "socialHandle": "@priovexofficial", "socialUrl": "https://x.com/priovexofficial", "tagline": "Touch · Sound · Visuals · Games"}, "engine": {"name": "VEXORA™", "fullName": "PRIOVEX VEXORA™ Audio Engine", "tagline": "Generative 3D HRTF Binaural Audio Engine"}, "visualEngine": {"name": "LUMAVEX™", "fullName": "PRIOVEX LUMAVEX™ Visual Engine", "tagline": "Algorithmic 60fps Audio-Reactive Visual Engine"}, "ecosystem": [{"id": "quant-intel", "division": "QUANT & INTELLIGENCE", "label": "PRIOVEX Markets & Global Intelligence", "shortLabel": "Markets & Intel Terminal", "url": "https://markets.priovex.app", "description": "Live equity & options screening, technical charts, GDELT conflict radar, and real-time market intelligence."}], "apps": [{"id": "velvet-voltage", "num": "01", "title": "VELVET VOLTAGE", "subtitle": "VEXORA™ Audio + LUMAVEX™ Algorithmic Visuals · 8 Classic Worlds", "category": "Flagship Studio", "file": "velvet-voltage.html", "visualTheme": "velvet", "standalone": true, "featured": true, "badge": "VEXORA™ + LUMAVEX™", "bpm": "92–126 BPM", "accent": "#e8b86d", "accentSecondary": "#58c9ec", "description": "Every launch composes a warm, neutral-entry musical progression and a brand-new multi-layer LUMAVEX™ visual world, plus 8 classic gallery installations, consolidated 3-tab dock, and Dual A+V / 24-bit WAV recording.", "tags": ["VEXORA™ Audio", "LUMAVEX™ Visuals", "8 Art Worlds", "Dual A+V + WAV"], "tutorial": [{"title": "Unique Seed Every Startup", "body": "Rolls a fresh VEXORA™ musical seed and LUMAVEX™ algorithmic visual genome on every launch. Tap '↻ New Seed' anytime to generate a new world."}, {"title": "Touch Directly on Canvas", "body": "Tap or glide across the full-screen canvas to play luminous harmonics and spark ribbons with zero-lag coalesced touch."}, {"title": "Consolidated 3-Tab Studio Dock", "body": "Streamlined into 3 hubs: Visuals, Sound & FX (Groove/Stems + Master LPF/XY Pad), and Rec & Vault."}]}, {"id": "sunken-nave", "num": "02", "title": "THE SUNKEN NAVE", "subtitle": "Submerged Gothic Cathedral · Octobass & Hydro-Organ", "category": "Flagship Studio", "file": "sunken-nave.html", "visualTheme": "cathedral", "standalone": true, "featured": true, "badge": "LUMAVEX™ Cathedral · VEXORA™", "bpm": "118–132 BPM", "accent": "#22d3ee", "accentSecondary": "#818cf8", "description": "3D submerged gothic cathedral with 10 HRTF stems, distortion-free Butterworth Hydro Pressure filtering, Hold/Latch ON by default, 120 Hz LR4 mono sub, and Universal Rec Studio.", "tags": ["Octobass", "Hydro-Organ", "LUMAVEX™ Seeds", "Latched XY"], "tutorial": [{"title": "3D Cathedral Depth", "body": "Tap PLAY to awaken the submerged gothic cathedral and its 10 mixable HRTF spatial stems. Drag across the canvas to steer through the arches."}, {"title": "Clean Hydro Pressure & Latched XY", "body": "Open FX & Touch XY to sweep the distortion-free Hydro Pressure filter and smooth gate. Hold / Latch is ON by default."}]}, {"id": "night-current", "num": "03", "title": "NIGHT CURRENT", "subtitle": "3D Binaural Doppler Velocity Studio · Liquid DnB & UKG", "category": "Flagship Studio", "file": "night-current.html", "visualTheme": "highway", "standalone": true, "featured": true, "badge": "LUMAVEX™ Doppler · VEXORA™", "bpm": "134–174 BPM", "accent": "#22e6ff", "accentSecondary": "#ff922b", "description": "3D nocturnal wet-asphalt highway engine with 10-stem HRTF mixer, 4 DnB / UKG / Breakbeat kits, Latched Touch XY Doppler velocity & smooth slicer, zero-distortion M/S mastering, and Universal Rec Studio.", "tags": ["Liquid DnB", "Doppler HRTF", "LUMAVEX™ Seeds", "60fps HD Rec"], "tutorial": [{"title": "Nocturnal Doppler Velocity", "body": "Tap PLAY to ignite the wet-asphalt highway engine across Liquid DnB (174), Deep Roller (172), Nocturnal UKG (134), and Cinematic Breakbeat (140)."}, {"title": "3D Highway & Latched Doppler XY", "body": "Drag the canvas to steer camera yaw/pitch. Open FX & Touch XY to lock Doppler fly-by speed and smooth slicing."}]}, {"id": "inside-the-spruce", "num": "04", "title": "INSIDE THE SPRUCE", "subtitle": "3D Acoustic Soundbox · 4 Procedural Wood Chambers", "category": "Flagship Studio", "file": "spruce.html", "visualTheme": "spruce", "standalone": true, "featured": true, "badge": "LUMAVEX™ Spruce · VEXORA™", "bpm": "96–126 BPM", "accent": "#f5a642", "accentSecondary": "#49b6a8", "description": "Step inside a resonant amber acoustic soundbox. Swipe across the 4 glowing strings to play live harmonics, switch 4 procedural stereo wood convolver rooms, shape 10 HRTF stems, and capture Dual A+V or 24-bit WAV.", "tags": ["Touch Strings", "4 Wood Rooms", "LUMAVEX™ Seeds", "Rec Studio"], "tutorial": [{"title": "Step Inside the Soundbox", "body": "Tap Enter the Soundbox and swipe directly across the 4 illuminated strings on the canvas to play live harmonic phrases."}, {"title": "4 Procedural Acoustic Wood Rooms", "body": "Open Rooms & Master to morph between Inside the Soundbox, Luthier's Cedar Workshop, Stradivari Recital Hall, and Alpine Spruce Forest."}]}], "games": [{"id": "aether", "num": "G1", "title": "AETHER", "subtitle": "3D Binaural Spatial Flight · Harmonic Rings & Ribbons", "category": "3D Flight Game", "file": "game-aether.html", "visualTheme": "aether", "standalone": true, "featured": true, "badge": "3D Tunnel Flight · VEXORA™", "bpm": "Adaptive", "accent": "#22d3ee", "accentSecondary": "#a855f7", "description": "Pilot through an infinite 3D audio-reactive tunnel. Thread luminous Harmonic Rings, ride HRTF Energy Ribbons, dodge barriers, and detonate bass drops with Zen Flow support and clean neutral audio startup.", "tags": ["3D Tunnel", "Zen Flow", "VEXORA™ Audio", "LUMAVEX™ Visuals"], "tutorial": [{"title": "Steer the 3D Tunnel", "body": "Drag anywhere on the stage to glide through the 3D tunnel, thread glowing Harmonic Rings, and surf Energy Ribbons."}, {"title": "Drops & Audio Toggle", "body": "Double-tap or tap the Drop button when charged to shatter barriers. Use Audio ON/OFF in the top bar anytime."}]}, {"id": "nullspace", "num": "G2", "title": "NULLSPACE", "subtitle": "3D Vector Void & Gravity-Slingshot Survival", "category": "Void Strategy Game", "file": "game-nullspace.html", "visualTheme": "nullspace", "standalone": true, "featured": true, "badge": "New · Gravity Void · LUMAVEX™", "bpm": "Adaptive", "accent": "#a855f7", "accentSecondary": "#38bdf8", "description": "Enter an algorithmic vector void. Tap or hold to place gravitational Singularity Wells that bend incoming Void Pulses into golden Harmonic Anchors, chain multi-kill slingshots, and survive escalating waves.", "tags": ["Gravity Physics", "Anti-Repeat Seeds", "VEXORA™ Audio", "LUMAVEX™ Visuals"], "tutorial": [{"title": "Bend Gravity in the Void", "body": "Hold anywhere on the canvas to open a Gravity Well that curves Void Pulses away from your Core and slingshots them into golden targets."}, {"title": "Detonate Collapse Waves", "body": "Release a charged well or tap Collapse (Space) at 100% energy to clear the void and boost your wave multiplier."}]}, {"id": "pulse-drift", "num": "G3", "title": "PULSE DRIFT", "subtitle": "Tactile Harmonic Reflex Game · VEXORA™ + LUMAVEX™", "category": "Reflex Arcade Game", "file": "game-pulse-drift.html", "visualTheme": "pulsedrift", "standalone": true, "featured": true, "badge": "Reflex Arcade · VEXORA™", "bpm": "Adaptive", "accent": "#38bdf8", "accentSecondary": "#f5a642", "description": "Guide your Resonance Core with direct touch, mouse, or keys to chain harmonic orbs, weave past Fracture Shards, and fire Phase Bursts inside a brand-new randomized LUMAVEX™ visual world and VEXORA™ scale every run.", "tags": ["Tactile Reflex", "Anti-Repeat Seeds", "VEXORA™ Audio", "60fps Touch"], "tutorial": [{"title": "Every Run Rolls a Unique World", "body": "Generates a fresh LUMAVEX™ visual genome and VEXORA™ scale on every launch. Tap '↻ Seed' anytime to reroll."}, {"title": "Chain Orbs & Fire Phase Bursts", "body": "Drag anywhere to steer, chain orbs up to x12 combo, and tap Phase Burst (or Space / double-tap) at 100% charge."}]}]};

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
  // SMART PLATFORM & ECOSYSTEM LANGUAGE ENGINE (IP + BROWSER + CONTROLS SYNC)
  // ==========================================================================
  window.PRIOVEX_I18N = (function () {
    const LANGS = [
      { code: "en", label: "EN", name: "English" },
      { code: "th", label: "TH", name: "ไทย" },
      { code: "es", label: "ES", name: "Español" },
      { code: "ja", label: "JA", name: "日本語" },
      { code: "ko", label: "KO", name: "한국어" },
      { code: "fr", label: "FR", name: "Français" },
      { code: "de", label: "DE", name: "Deutsch" },
      { code: "pt", label: "PT", name: "Português" },
      { code: "zh", label: "ZH", name: "中文" },
      { code: "id", label: "ID", name: "Bahasa" }
    ];
    const CODES = LANGS.map((l) => l.code);

    // Core UI + Platform + Ecosystem + Controls Dictionary
    const DICT = {
      en: {
        nav_home: "Home", nav_studios: "Studios", nav_games: "Games", nav_pg: "Playground", nav_all: "All Apps",
        btn_full: "Full", btn_exit: "Exit", btn_guide: "Guide", btn_audio_on: "Audio: ON", btn_audio_off: "Audio: OFF",
        btn_play: "Play", btn_stop: "Stop", btn_seed: "Seed", btn_rec: "Rec", btn_done: "Done", btn_close: "Close",
        hp_note: "Best with headphones", hero_title: "Tactile 3D Studios & Games.",
        hero_sub: "Zero-distortion interactive studios, games, and algorithmic visual worlds — powered by VEXORA™ & LUMAVEX™ with instant touch response.",
        sec_studios: "Flagship Studios", sec_games: "PRIOVEX Games Arcade", sec_pg: "Sound Playground",
        cta_velvet: "Launch Velvet Voltage", cta_games: "Enter Games Arcade", cta_pg: "Sound Playground",
        eco_markets: "Open PRIOVEX Markets", fb_title: "Feedback, Contact & Early Access",
        lbl_score: "SCORE", lbl_combo: "COMBO", lbl_best: "BEST", lbl_wave: "WAVE",
        lbl_mixer: "Mixer", lbl_fx: "FX & XY", lbl_rooms: "Rooms", lbl_vault: "Vault", lbl_controls: "Controls",
        lbl_privacy: "Privacy", lbl_legal: "Legal & IP", btn_start: "Start", btn_again: "Play Again"
      },
      th: {
        nav_home: "หน้าหลัก", nav_studios: "สตูดิโอ", nav_games: "เกม", nav_pg: "เพลย์กราวด์", nav_all: "แอปทั้งหมด",
        btn_full: "เต็มจอ", btn_exit: "ออก", btn_guide: "คู่มือ", btn_audio_on: "เสียง: เปิด", btn_audio_off: "เสียง: ปิด",
        btn_play: "เล่น", btn_stop: "หยุด", btn_seed: "สุ่ม", btn_rec: "บันทึก", btn_done: "เสร็จสิ้น", btn_close: "ปิด",
        hp_note: "แนะนำให้ใส่หูฟัง", hero_title: "สตูดิโอเสียง 3 มิติ และเกมสัมผัสลื่นไหล",
        hero_sub: "สตูดิโออินเทอร์แอกทีฟ เกม และโลกภาพอัลกอริทึมไร้เสียงแตก ขับเคลื่อนด้วย VEXORA™ และ LUMAVEX™",
        sec_studios: "สตูดิโอเรือธง", sec_games: "PRIOVEX เกมอาร์เคด", sec_pg: "ซาวด์เพลย์กราวด์",
        cta_velvet: "เปิด Velvet Voltage", cta_games: "เข้าสู่หมวดเกม", cta_pg: "ซาวด์เพลย์กราวด์",
        eco_markets: "เปิด PRIOVEX Markets", fb_title: "ข้อเสนอแนะ ติดต่อ และสิทธิ์ทดลองก่อนใคร",
        lbl_score: "คะแนน", lbl_combo: "คอมโบ", lbl_best: "สูงสุด", lbl_wave: "เวฟ",
        lbl_mixer: "มิกเซอร์", lbl_fx: "เอฟเฟกต์", lbl_rooms: "ห้องเสียง", lbl_vault: "คลังเสียง", lbl_controls: "ควบคุม",
        lbl_privacy: "ความเป็นส่วนตัว", lbl_legal: "กฎหมายและลิขสิทธิ์", btn_start: "เริ่ม", btn_again: "เล่นอีกครั้ง"
      },
      es: {
        nav_home: "Inicio", nav_studios: "Estudios", nav_games: "Juegos", nav_pg: "Laboratorio", nav_all: "Todas",
        btn_full: "Pantalla", btn_exit: "Salir", btn_guide: "Guía", btn_audio_on: "Audio: ON", btn_audio_off: "Audio: OFF",
        btn_play: "Play", btn_stop: "Parar", btn_seed: "Semilla", btn_rec: "Grabar", btn_done: "Listo", btn_close: "Cerrar",
        hp_note: "Mejor con auriculares", hero_title: "Estudios 3D Táctiles y Juegos.",
        hero_sub: "Estudios interactivos, juegos y mundos visuales algorítmicos sin distorsión con VEXORA™ y LUMAVEX™.",
        sec_studios: "Estudios Principales", sec_games: "PRIOVEX Juegos", sec_pg: "Laboratorio Sonoro",
        cta_velvet: "Abrir Velvet Voltage", cta_games: "Ir a Juegos", cta_pg: "Laboratorio Sonoro",
        eco_markets: "Abrir PRIOVEX Markets", fb_title: "Comentarios, Contacto y Acceso Anticipado",
        lbl_score: "PUNTOS", lbl_combo: "COMBO", lbl_best: "RÉCORD", lbl_wave: "OLEADA",
        lbl_mixer: "Mezcla", lbl_fx: "FX y XY", lbl_rooms: "Salas", lbl_vault: "Bóveda", lbl_controls: "Controles",
        lbl_privacy: "Privacidad", lbl_legal: "Legal e IP", btn_start: "Iniciar", btn_again: "Jugar de Nuevo"
      },
      ja: {
        nav_home: "ホーム", nav_studios: "スタジオ", nav_games: "ゲーム", nav_pg: "サウンド", nav_all: "全アプリ",
        btn_full: "全画面", btn_exit: "終了", btn_guide: "ガイド", btn_audio_on: "音声: ON", btn_audio_off: "音声: OFF",
        btn_play: "再生", btn_stop: "停止", btn_seed: "シード", btn_rec: "録音", btn_done: "完了", btn_close: "閉じる",
        hp_note: "ヘッドホン推奨", hero_title: "触覚 3D オーディオスタジオ＆ゲーム",
        hero_sub: "VEXORA™ と LUMAVEX™ が駆動する歪みのないインタラクティブ・スタジオとゲーム体験。",
        sec_studios: "フラッグシップ・スタジオ", sec_games: "PRIOVEX ゲーム", sec_pg: "サウンド・プレイグラウンド",
        cta_velvet: "Velvet Voltage を起動", cta_games: "ゲーム一覧へ", cta_pg: "サウンド・プレイグラウンド",
        eco_markets: "PRIOVEX Markets を開く", fb_title: "フィードバック・お問い合わせ",
        lbl_score: "スコア", lbl_combo: "コンボ", lbl_best: "ベスト", lbl_wave: "ウェーブ",
        lbl_mixer: "ミキサー", lbl_fx: "FX & XY", lbl_rooms: "空間", lbl_vault: "サンプル", lbl_controls: "操作",
        lbl_privacy: "プライバシー", lbl_legal: "法務・知財", btn_start: "スタート", btn_again: "もう一度"
      },
      ko: {
        nav_home: "홈", nav_studios: "스튜디오", nav_games: "게임", nav_pg: "사운드", nav_all: "전체 앱",
        btn_full: "전체화면", btn_exit: "나가기", btn_guide: "가이드", btn_audio_on: "오디오: ON", btn_audio_off: "오디오: OFF",
        btn_play: "재생", btn_stop: "정지", btn_seed: "시드", btn_rec: "녹화", btn_done: "완료", btn_close: "닫기",
        hp_note: "헤드폰 권장", hero_title: "촉각 3D 오디오 스튜디오 & 게임",
        hero_sub: "VEXORA™와 LUMAVEX™ 기반의 무왜곡 인터랙티브 3D 스튜디오 및 게임.",
        sec_studios: "대표 스튜디오", sec_games: "PRIOVEX 게임", sec_pg: "사운드 플레이그라운드",
        cta_velvet: "Velvet Voltage 시작", cta_games: "게임 아케이드", cta_pg: "사운드 플레이그라운드",
        eco_markets: "PRIOVEX Markets 열기", fb_title: "피드백 및 문의",
        lbl_score: "점수", lbl_combo: "콤보", lbl_best: "최고", lbl_wave: "웨이브",
        lbl_mixer: "믹서", lbl_fx: "FX & XY", lbl_rooms: "공간", lbl_vault: "보관함", lbl_controls: "컨트롤",
        lbl_privacy: "개인정보", lbl_legal: "법률 및 IP", btn_start: "시작", btn_again: "다시 플레이"
      },
      fr: {
        nav_home: "Accueil", nav_studios: "Studios", nav_games: "Jeux", nav_pg: "Labo Son", nav_all: "Toutes",
        btn_full: "Plein écran", btn_exit: "Quitter", btn_guide: "Guide", btn_audio_on: "Audio: ON", btn_audio_off: "Audio: OFF",
        btn_play: "Lire", btn_stop: "Stop", btn_seed: "Graine", btn_rec: "Enreg.", btn_done: "Fini", btn_close: "Fermer",
        hp_note: "Idéal au casque", hero_title: "Studios 3D Tactiles & Jeux.",
        hero_sub: "Studios interactifs, jeux et mondes visuels algorithmiques propulsés par VEXORA™ et LUMAVEX™.",
        sec_studios: "Studios Phares", sec_games: "PRIOVEX Jeux", sec_pg: "Terrain Sonore",
        cta_velvet: "Lancer Velvet Voltage", cta_games: "Ouvrir les Jeux", cta_pg: "Terrain Sonore",
        eco_markets: "Ouvrir PRIOVEX Markets", fb_title: "Contact & Accès Anticipé",
        lbl_score: "SCORE", lbl_combo: "COMBO", lbl_best: "MEILLEUR", lbl_wave: "VAGUE",
        lbl_mixer: "Mixeur", lbl_fx: "FX & XY", lbl_rooms: "Salles", lbl_vault: "Coffre", lbl_controls: "Contrôles",
        lbl_privacy: "Confidentialité", lbl_legal: "Mentions & IP", btn_start: "Démarrer", btn_again: "Rejouer"
      },
      de: {
        nav_home: "Start", nav_studios: "Studios", nav_games: "Spiele", nav_pg: "Klanglabor", nav_all: "Alle Apps",
        btn_full: "Vollbild", btn_exit: "Beenden", btn_guide: "Hilfe", btn_audio_on: "Audio: AN", btn_audio_off: "Audio: AUS",
        btn_play: "Start", btn_stop: "Stopp", btn_seed: "Seed", btn_rec: "Aufn.", btn_done: "Fertig", btn_close: "Schließen",
        hp_note: "Am besten mit Kopfhörern", hero_title: "Taktile 3D-Studios & Spiele.",
        hero_sub: "Verzerrungsfreie interaktive Studios, Spiele und algorithmische Bildwelten mit VEXORA™ & LUMAVEX™.",
        sec_studios: "Flaggschiff-Studios", sec_games: "PRIOVEX Spiele", sec_pg: "Klanglabor",
        cta_velvet: "Velvet Voltage starten", cta_games: "Zu den Spielen", cta_pg: "Klanglabor",
        eco_markets: "PRIOVEX Markets öffnen", fb_title: "Feedback & Kontakt",
        lbl_score: "PUNKTE", lbl_combo: "KOMBO", lbl_best: "BESTWERT", lbl_wave: "WELLE",
        lbl_mixer: "Mixer", lbl_fx: "FX & XY", lbl_rooms: "Räume", lbl_vault: "Tresor", lbl_controls: "Steuerung",
        lbl_privacy: "Datenschutz", lbl_legal: "Recht & IP", btn_start: "Starten", btn_again: "Nochmal"
      },
      pt: {
        nav_home: "Início", nav_studios: "Estúdios", nav_games: "Jogos", nav_pg: "Som Lab", nav_all: "Todos",
        btn_full: "Tela Cheia", btn_exit: "Sair", btn_guide: "Guia", btn_audio_on: "Áudio: ON", btn_audio_off: "Áudio: OFF",
        btn_play: "Tocar", btn_stop: "Parar", btn_seed: "Semente", btn_rec: "Gravar", btn_done: "Pronto", btn_close: "Fechar",
        hp_note: "Melhor com fones", hero_title: "Estúdios 3D Táteis e Jogos.",
        hero_sub: "Estúdios interativos, jogos e mundos visuais algorítmicos com VEXORA™ e LUMAVEX™.",
        sec_studios: "Estúdios Principais", sec_games: "PRIOVEX Jogos", sec_pg: "Sound Playground",
        cta_velvet: "Abrir Velvet Voltage", cta_games: "Entrar nos Jogos", cta_pg: "Sound Playground",
        eco_markets: "Abrir PRIOVEX Markets", fb_title: "Feedback e Contato",
        lbl_score: "PONTOS", lbl_combo: "COMBO", lbl_best: "RECORDE", lbl_wave: "ONDA",
        lbl_mixer: "Mixer", lbl_fx: "FX & XY", lbl_rooms: "Salas", lbl_vault: "Cofre", lbl_controls: "Controles",
        lbl_privacy: "Privacidade", lbl_legal: "Legal e IP", btn_start: "Iniciar", btn_again: "Jogar Novamente"
      },
      zh: {
        nav_home: "首页", nav_studios: "工作室", nav_games: "游戏", nav_pg: "声音游乐场", nav_all: "全部应用",
        btn_full: "全屏", btn_exit: "退出", btn_guide: "指南", btn_audio_on: "音频: 开", btn_audio_off: "音频: 关",
        btn_play: "播放", btn_stop: "停止", btn_seed: "随机", btn_rec: "录制", btn_done: "完成", btn_close: "关闭",
        hp_note: "建议佩戴耳机", hero_title: "触感 3D 音频工作室与游戏",
        hero_sub: "由 VEXORA™ 与 LUMAVEX™ 驱动的无失真交互式 3D 工作室、游戏与算法视觉世界。",
        sec_studios: "旗舰工作室", sec_games: "PRIOVEX 游戏厅", sec_pg: "声音游乐场",
        cta_velvet: "启动 Velvet Voltage", cta_games: "进入游戏厅", cta_pg: "声音游乐场",
        eco_markets: "打开 PRIOVEX Markets", fb_title: "反馈与联系",
        lbl_score: "得分", lbl_combo: "连击", lbl_best: "最高", lbl_wave: "波次",
        lbl_mixer: "混音", lbl_fx: "效果", lbl_rooms: "空间", lbl_vault: "采样库", lbl_controls: "控制",
        lbl_privacy: "隐私", lbl_legal: "法律与版权", btn_start: "开始", btn_again: "再玩一次"
      },
      id: {
        nav_home: "Beranda", nav_studios: "Studio", nav_games: "Game", nav_pg: "Taman Suara", nav_all: "Semua App",
        btn_full: "Layar Penuh", btn_exit: "Keluar", btn_guide: "Panduan", btn_audio_on: "Audio: ON", btn_audio_off: "Audio: OFF",
        btn_play: "Mulai", btn_stop: "Stop", btn_seed: "Acak", btn_rec: "Rekam", btn_done: "Selesai", btn_close: "Tutup",
        hp_note: "Lebih baik pakai headphone", hero_title: "Studio 3D Taktil & Game.",
        hero_sub: "Studio interaktif, game, dan dunia visual algoritmik bebas distorsi dengan VEXORA™ & LUMAVEX™.",
        sec_studios: "Studio Utama", sec_games: "PRIOVEX Game", sec_pg: "Taman Suara",
        cta_velvet: "Buka Velvet Voltage", cta_games: "Masuk Game", cta_pg: "Taman Suara",
        eco_markets: "Buka PRIOVEX Markets", fb_title: "Masukan & Kontak",
        lbl_score: "SKOR", lbl_combo: "KOMBO", lbl_best: "TERBAIK", lbl_wave: "WAVE",
        lbl_mixer: "Mixer", lbl_fx: "FX & XY", lbl_rooms: "Ruang", lbl_vault: "Sampel", lbl_controls: "Kontrol",
        lbl_privacy: "Privasi", lbl_legal: "Hukum & IP", btn_start: "Mulai", btn_again: "Main Lagi"
      }
    };

    // Automatic Control Text Normalization Map (translates existing buttons/controls seamlessly!)
    const CTRL_MAP = {
      "PLAY": "btn_play", "▶ PLAY": "btn_play", "STOP": "btn_stop", "■ STOP": "btn_stop",
      "AUDIO ON": "btn_audio_on", "SOUND: ON": "btn_audio_on", "AUDIO: ON": "btn_audio_on",
      "AUDIO OFF": "btn_audio_off", "SOUND: OFF": "btn_audio_off", "AUDIO: OFF": "btn_audio_off",
      "EXIT": "btn_exit", "✕ EXIT": "btn_exit", "FULL": "btn_full", "⛶ FULL": "btn_full",
      "GUIDE": "btn_guide", "? GUIDE": "btn_guide", "DONE": "btn_done", "CLOSE": "btn_close",
      "CONTROLS": "lbl_controls", "10-STEM MIXER": "lbl_mixer", "MIXER (10 STEMS)": "lbl_mixer",
      "FX & TOUCH XY": "lbl_fx", "FX & XY PAD": "lbl_fx", "ROOMS & MASTERING": "lbl_rooms",
      "ROOMS & MASTER": "lbl_rooms", "SAMPLE VAULT": "lbl_vault", "PRIVACY": "lbl_privacy",
      "LEGAL & IP": "lbl_legal", "REC STUDIO": "btn_rec", "● REC": "btn_rec", "REC": "btn_rec",
      "HOME": "nav_home", "ALL APPS": "nav_all", "GAMES": "nav_games", "SOUND PLAYGROUND": "nav_pg"
    };

    let currentLang = "en";
    let detectedCountry = "";

    function t(key, fallback) {
      const pack = DICT[currentLang] || DICT.en;
      return pack[key] || (DICT.en && DICT.en[key]) || fallback || key;
    }

    function syncEcosystemLinks() {
      document.querySelectorAll("a[href]").forEach((a) => {
        const raw = a.getAttribute("href");
        if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("javascript:")) return;
        const isInternal = raw.startsWith("./") || raw.startsWith("../") || raw.startsWith("/");
        const isEcosystem = /markets\.priovex\.app|labs\.priovex\.app/i.test(raw);
        if (!isInternal && !isEcosystem) return;
        try {
          const u = new URL(raw, window.location.href);
          if (currentLang === "en") u.searchParams.delete("lang");
          else u.searchParams.set("lang", currentLang);
          if (isInternal) a.setAttribute("href", u.pathname + u.search + u.hash);
          else a.setAttribute("href", u.toString());
        } catch (e) {}
      });
    }

    function applyToDom() {
      document.documentElement.lang = currentLang;
      // 1. Explicit data-i18n attributes
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (key) el.textContent = t(key, el.textContent);
      });
      // 2. Smart auto-translation of interactive controls (buttons, tabs, pills) without breaking child SVGs
      document.querySelectorAll("button, .tab-btn, .pill-btn, .hud-btn, .pvx-core-btn, .corner-pill").forEach((el) => {
        if (el.hasAttribute("data-i18n") || el.querySelector("svg, input, select")) return;
        if (!el.dataset.pvxOrig) el.dataset.pvxOrig = (el.textContent || "").trim();
        const orig = el.dataset.pvxOrig;
        const norm = orig.toUpperCase().replace(/\s+/g, " ");
        const mapKey = CTRL_MAP[norm];
        if (mapKey) {
          const prefix = orig.startsWith("✕") ? "✕ " : (orig.startsWith("⛶") ? "⛶ " : (orig.startsWith("?") ? "? " : (orig.startsWith("▶") ? "▶ " : (orig.startsWith("■") ? "■ " : (orig.startsWith("●") ? "● " : "")))));
          const val = t(mapKey, orig);
          el.textContent = (prefix && !val.startsWith(prefix.trim())) ? (prefix + val) : val;
        }
      });
      // 3. Sync all language selectors on page
      document.querySelectorAll(".pvx-lang-sel").forEach((sel) => { if (sel.value !== currentLang) sel.value = currentLang; });
      syncEcosystemLinks();
      document.dispatchEvent(new CustomEvent("priovex:lang", { detail: { lang: currentLang, country: detectedCountry } }));
    }

    function setLang(code, persist) {
      const clean = String(code || "en").toLowerCase().slice(0, 2);
      currentLang = CODES.includes(clean) ? clean : "en";
      if (persist) { try { localStorage.setItem("pvx_lang_v1", currentLang); } catch (e) {} }
      applyToDom();
      return currentLang;
    }

    function buildLangSelect() {
      const sel = document.createElement("select");
      sel.className = "pvx-lang-sel";
      sel.setAttribute("aria-label", "Language");
      sel.title = "Smart Language (IP + Ecosystem Sync)";
      LANGS.forEach((l) => {
        const opt = document.createElement("option");
        opt.value = l.code;
        opt.textContent = `🌐 ${l.label} · ${l.name}`;
        sel.appendChild(opt);
      });
      sel.value = currentLang;
      sel.addEventListener("change", () => setLang(sel.value, true));
      return sel;
    }

    async function autoDetect() {
      // 1. URL ?lang= override (ecosystem cross-link priority)
      try {
        const q = new URLSearchParams(window.location.search).get("lang");
        if (q && CODES.includes(q.toLowerCase().slice(0, 2))) {
          setLang(q, true);
          return;
        }
      } catch (e) {}
      // 2. Saved user preference
      try {
        const saved = localStorage.getItem("pvx_lang_v1");
        if (saved && CODES.includes(saved)) {
          setLang(saved, false);
          return;
        }
      } catch (e) {}
      // 3. Native Cloudflare Edge IP Country Sensing (/cdn-cgi/trace — zero _worker.js needed!)
      const IP_COUNTRY_LANG = {
        TH: "th", JP: "ja", KR: "ko", CN: "zh", TW: "zh", HK: "zh",
        ID: "id", ES: "es", MX: "es", AR: "es", CO: "es", CL: "es", PE: "es",
        FR: "fr", BE: "fr", DE: "de", AT: "de", CH: "de", BR: "pt", PT: "pt"
      };
      try {
        const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        const tid = ctrl ? setTimeout(() => ctrl.abort(), 1400) : null;
        const res = await fetch("/cdn-cgi/trace", { cache: "no-store", signal: ctrl ? ctrl.signal : undefined });
        if (tid) clearTimeout(tid);
        if (res.ok) {
          const txt = await res.text();
          const m = txt.match(/^loc=([A-Z]{2})/m);
          if (m && m[1]) {
            detectedCountry = m[1];
            const mapped = IP_COUNTRY_LANG[detectedCountry];
            if (mapped && CODES.includes(mapped)) {
              setLang(mapped, false);
              return;
            }
          }
        }
      } catch (e) {}
      // 4. Browser language / timezone fallback
      try {
        const nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
        const c2 = nav.toLowerCase().slice(0, 2);
        if (CODES.includes(c2)) { setLang(c2, false); return; }
      } catch (e) {}
      setLang("en", false);
    }

    return { LANGS, t, getLang: () => currentLang, setLang, applyToDom, buildLangSelect, autoDetect };
  })();

  // ==========================================================================
  // UNIVERSAL EXIT HELPER (Cleanly mutes audio, exits fullscreen, returns home)
  // ==========================================================================
  function exitToHub(targetHref) {
    try {
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen();
    } catch (e) {}
    try {
      if (window.parent && window.parent !== window) {
        const orig = (window.location.origin && window.location.origin !== "null") ? window.location.origin : "*";
        window.parent.postMessage({ type: "PRIOVEX_EXIT_STAGE" }, orig);
      }
    } catch (e) {}
    const dest = targetHref || EXIT_HREF;
    const lang = window.PRIOVEX_I18N ? window.PRIOVEX_I18N.getLang() : "en";
    window.location.href = (lang && lang !== "en" && !dest.includes("lang=")) ? (dest + (dest.includes("?") ? "&" : "?") + "lang=" + lang) : dest;
  }
  window.PRIOVEX_EXIT = exitToHub;

  function hydrateBrandAssets() {
    let fav = document.querySelector('link[rel="icon"]');
    if (!fav) { fav = document.createElement("link"); fav.rel = "icon"; document.head.appendChild(fav); }
    fav.type = "image/png"; fav.href = FAVICON_SRC;
    document.querySelectorAll('img[data-pvx-logo="wide"]').forEach((img) => {
      img.decoding = "async";
      if (!img.getAttribute("src")) img.src = LOGO_WIDE_SRC;
      if (!img.alt) img.alt = "PRIOVEX | LABS";
    });
    document.querySelectorAll('img[data-pvx-logo="icon"]').forEach((img) => {
      img.decoding = "async";
      if (!img.getAttribute("src")) img.src = LOGO_ICON_SRC;
      if (!img.alt) img.alt = "PRIOVEX | LABS";
    });
    document.querySelectorAll("a[data-pvx-brand-url]").forEach((a) => { a.href = HOME_HREF; });
  }

  function injectCoreStyles() {
    if (document.getElementById("pvx-core-styles")) return;
    const style = document.createElement("style");
    style.id = "pvx-core-styles";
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
      .pvx-core-floating-bar {
        position: fixed; top: max(8px, env(safe-area-inset-top)); right: 10px; z-index: 99990;
        display: inline-flex; align-items: center; gap: 5px; padding: 4px 6px; border-radius: 999px;
        background: rgba(6, 12, 24, 0.94); border: 1px solid rgba(56, 189, 248, 0.34);
      }
      @media (max-width: 720px) {
        .pvx-core-btn, .pvx-lang-sel { height: 26px; padding: 0 7px; font-size: 10.5px; }
        .pvx-lang-sel { max-width: 68px; }
      }
      #pvxTutorialBackdrop, #pvxVexoraBackdrop, #pvxLumavexBackdrop {
        position: fixed; inset: 0; z-index: 100005; background: rgba(2, 6, 14, 0.86);
        display: none; align-items: center; justify-content: center; padding: 16px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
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
      .vexora-badge-pill, .lumavex-badge-pill {
        display: inline-flex; align-items: center; gap: 6px; padding: 4px 6px 4px 10px; border-radius: 999px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;
        cursor: pointer; user-select: none; white-space: nowrap; transition: transform 0.14s ease, border-color 0.14s ease;
      }
      .vexora-badge-pill { background: rgba(14, 22, 40, 0.95); border: 1px solid rgba(56, 189, 248, 0.44); color: #e2f3ff; }
      .vexora-badge-pill .vx-kicker { color: #8ea6bf; font-weight: 700; font-size: 9px; }
      .vexora-badge-pill .vx-name { background: linear-gradient(90deg, #e8b86d 0%, #38bdf8 60%, #a855f7 100%); -webkit-background-clip: text; background-clip: text; color: transparent; font-weight: 900; }
      .vexora-q-btn, .lumavex-q-btn { display: inline-flex; align-items: center; justify-content: center; width: 18px; height: 18px; border-radius: 50%; font-family: ui-monospace, monospace; font-size: 10.5px; font-weight: 900; line-height: 1; flex-shrink: 0; }
      .vexora-q-btn { border: 1px solid rgba(56, 189, 248, 0.6); background: rgba(56, 189, 248, 0.18); color: #7dd3fc; }
      .lumavex-badge-pill { background: rgba(20, 14, 38, 0.95); border: 1px solid rgba(192, 132, 252, 0.48); color: #f3e8ff; }
      .lumavex-badge-pill .lx-kicker { color: #a5b4fc; font-weight: 700; font-size: 9px; }
      .lumavex-badge-pill .lx-name { background: linear-gradient(90deg, #f472b6 0%, #c084fc 48%, #38bdf8 100%); -webkit-background-clip: text; background-clip: text; color: transparent; font-weight: 900; }
      .lumavex-q-btn { border: 1px solid rgba(192, 132, 252, 0.65); background: rgba(192, 132, 252, 0.20); color: #e9d5ff; }
      .vx-card { width: min(540px, 100%); max-height: 90dvh; overflow-y: auto; background: linear-gradient(160deg, #0d1629 0%, #060a14 100%); border: 1px solid rgba(56, 189, 248, 0.42); border-radius: 20px; box-shadow: 0 28px 72px rgba(0, 0, 0, 0.78); color: #eef6ff; overflow: hidden; display: flex; flex-direction: column; }
      .vx-stage-wrap { position: relative; height: 126px; background: #040710; border-bottom: 1px solid rgba(56, 189, 248, 0.22); overflow: hidden; flex-shrink: 0; }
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
      .vx-roll-btn { appearance: none; border: 1px solid rgba(232, 184, 109, 0.55); background: rgba(232, 184, 109, 0.14); color: #fce5b8; border-radius: 999px; padding: 8px 14px; font-size: 12px; font-weight: 700; cursor: pointer; }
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

  // Signature 30fps Card Previews (0% CPU Off-Screen)
  function attachLiveCardPreview(canvas, theme, accent, accent2) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    let visible = false, rafId = null, lastMs = 0, t = Math.random() * 12, cw = 320, ch = 160;
    function fit() {
      const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return;
      cw = r.width; ch = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.floor(cw * dpr); canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function draw(now) {
      if (!visible || document.hidden) { rafId = null; return; }
      rafId = requestAnimationFrame(draw); if (now - lastMs < 33) return; lastMs = now; t += 0.028;
      const w = cw, h = ch, cx = w * 0.5, cy = h * 0.5, col1 = accent || "#38bdf8", col2 = accent2 || "#c084fc";
      const bg = ctx.createRadialGradient(cx, cy, 6, cx, cy, w * 0.72);
      bg.addColorStop(0, theme === "spruce" ? "#5c2f0e" : (theme === "velvet" ? "#241628" : (theme === "nullspace" ? "#1b0d30" : "#101b34")));
      bg.addColorStop(1, "#04070f");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      if (theme === "aether") {
        for (let i = 0; i < 8; i++) {
          const p = ((i / 8 + t * 0.14) % 1), rad = 10 + p * Math.max(w, h) * 0.52;
          ctx.strokeStyle = i % 2 === 0 ? "#22d3ee" : "#a855f7"; ctx.globalAlpha = (1 - p) * 0.82; ctx.lineWidth = 1.6 + p * 2;
          ctx.beginPath(); ctx.arc(cx + Math.sin(t + i) * 14 * (1 - p), cy + Math.cos(t + i) * 8 * (1 - p), rad, 0, Math.PI * 2); ctx.stroke();
        }
      } else if (theme === "nullspace") {
        ctx.strokeStyle = "rgba(168,85,247,0.34)"; ctx.lineWidth = 1.2;
        for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.arc(cx, cy, i * 24, 0, Math.PI * 2); ctx.stroke(); }
        for (let k = 0; k < 6; k++) {
          const a = t * (0.9 + k * 0.15) + k * 1.05, rr = 24 + (k % 3) * 26;
          ctx.fillStyle = k % 2 === 0 ? "#38bdf8" : "#f5a642";
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rr * 1.4, cy + Math.sin(a) * rr * 0.72, 3.6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
      } else if (theme === "pulsedrift") {
        for (let r = 0; r < 3; r++) {
          ctx.strokeStyle = r % 2 === 0 ? "rgba(56,189,248,0.36)" : "rgba(192,132,252,0.32)";
          ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, cy, 34 + r * 28, 18 + r * 14, t * 0.25 * (r % 2 ? -1 : 1), 0, Math.PI * 2); ctx.stroke();
        }
        const px = cx + Math.cos(t * 1.4) * (w * 0.22), py = cy + Math.sin(t * 2.1) * (h * 0.24);
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
        for (let s = 0; s < 3; s++) {
          const sx = ((s * 0.37 + t * 0.08) % 1) * w, sy = ((s * 0.29 + t * 0.06) % 1) * h;
          ctx.strokeStyle = "#fb7185"; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(sx, sy - 7); ctx.lineTo(sx + 6, sy); ctx.lineTo(sx, sy + 7); ctx.lineTo(sx - 6, sy); ctx.closePath(); ctx.stroke();
        }
      } else if (theme === "cathedral") {
        for (let i = 0; i < 7; i++) {
          const z = ((i / 7 - t * 0.08) % 1 + 1) % 1, p = Math.pow(1 - z, 2.0), hw = 18 + p * w * 0.52;
          ctx.strokeStyle = `rgba(56,189,248,${(0.18 + p * 0.72).toFixed(2)})`; ctx.lineWidth = 1.2 + p * 2;
          ctx.beginPath(); ctx.moveTo(cx - hw, h); ctx.lineTo(cx - hw, cy - p * h * 0.18); ctx.quadraticCurveTo(cx, cy - 34 - p * h * 0.42, cx + hw, cy - p * h * 0.18); ctx.lineTo(cx + hw, h); ctx.stroke();
        }
      } else if (theme === "highway") {
        const hy = h * 0.44;
        [-2, -1, 0, 1, 2].forEach((off, idx) => { ctx.beginPath(); ctx.moveTo(cx + off * 4, hy); ctx.lineTo(cx + off * w * 0.38, h); ctx.strokeStyle = (idx === 0 || idx === 4) ? "rgba(255,146,43,0.65)" : "rgba(34,230,255,0.52)"; ctx.lineWidth = 1.5; ctx.stroke(); });
      } else if (theme === "spruce") {
        for (let s = 0; s < 4; s++) {
          const sx = cx + (s - 1.5) * 18; ctx.beginPath();
          for (let y = 0; y <= h; y += 8) { const yn = y / h, disp = Math.sin(yn * Math.PI * (2 + s) + t * (8 + s * 2)) * 6 * Math.sin(yn * Math.PI); if (y === 0) ctx.moveTo(sx + disp, y); else ctx.lineTo(sx + disp, y); }
          ctx.strokeStyle = "#ffe8bc"; ctx.lineWidth = 1.8 - s * 0.2; ctx.stroke();
        }
      } else {
        for (let l = 0; l < 5; l++) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 8) { const nx = x / w, y = h * (0.24 + l * 0.13) + Math.sin(nx * (6 + l * 2) + t * (1.2 + l * 0.22)) * 18 * Math.sin(nx * Math.PI); if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
          ctx.strokeStyle = l % 2 === 0 ? col1 : col2; ctx.lineWidth = l === 0 ? 2.2 : 1.4; ctx.stroke();
        }
      }
      ctx.restore();
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((es) => { visible = !!(es[0] && es[0].isIntersecting); if (visible) { fit(); if (!rafId) rafId = requestAnimationFrame(draw); } }, { threshold: 0.04 }).observe(canvas);
    } else { visible = true; fit(); rafId = requestAnimationFrame(draw); }
    document.addEventListener("visibilitychange", () => { if (!document.hidden && visible && !rafId) rafId = requestAnimationFrame(draw); });
  }
  window.PRIOVEX_PREVIEW = { attach: attachLiveCardPreview };

  // VEXORA™ Dynamic Pop-Up Card (?)
  window.PRIOVEX_VEXORA = (function () {
    const PILLARS = [
      { label: "01 Neutral Entry", title: "Calm Neutral Tones & Anti-Repeat Seeding", body: "Every launch opens smoothly on neutral harmonic intervals with zero jarring rumble, rolling a fresh scale, motif, or adaptive game audio layer via cryptographic anti-repeat RNG.", spec: "PRIOVEX_RNG Crypto Anti-Repeat · Neutral Entry" },
      { label: "02 Spatial Audio", title: "3D HRTF Headphone Spatialization", body: "Individual stems, game SFX, and ambient layers position cleanly in 360° binaural space paired with procedural stereo convolver spaces.", spec: "Web Audio HRTF Panner · Procedural Convolvers" },
      { label: "03 Clean Mastering", title: "Zero-Distortion Studio Mastering Bus", body: "Generous pre-bus headroom (0.44-0.58), 28-38 Hz rumble filter, 120 Hz mono-sub crossover, Butterworth Q=0.707 sweeps, click-free ramps, and transparent limiting.", spec: "120 Hz Mono-Sub · -1.8 to -2.2 dBFS Limiter" },
      { label: "04 One-Tap Toggle", title: "Instant Audio ON/OFF & Zero-Lag Unlock", body: "Every studio, game, and Sound Playground app includes reliable async AudioContext resume and an always-reachable Audio ON/OFF toggle.", spec: "Instant Gesture Unlock · 1-Tap Mute/Unmute" }
    ];
    const SEEDS = [
      { name: "Neutral Fifths", mode: "D Dorian · 104 BPM", c1: "#f6d696", c2: "#38b29b", c3: "#e38b5b" },
      { name: "Dorian Midnight", mode: "A Dorian · 116 BPM", c1: "#38bdf8", c2: "#818cf8", c3: "#34d399" },
      { name: "Lydian Horizon", mode: "F Lydian · 108 BPM", c1: "#e8b86d", c2: "#58c9ec", c3: "#c97a4b" },
      { name: "Aurora Pent", mode: "B Pent · 120 BPM", c1: "#c084fc", c2: "#f472b6", c3: "#38bdf8" }
    ];
    let bd = null, raf = null, lastMs = 0, t = 0, ap = 0, si = 0;
    function renderP() { const p = PILLARS[ap]; bd.querySelectorAll(".vx-p-btn").forEach((b, i) => b.classList.toggle("active", i === ap)); bd.querySelector("#vxDetailBox").innerHTML = `<strong>${p.title}</strong><p>${p.body}</p><span class="vx-spec-tag">${p.spec}</span>`; }
    function draw(now) {
      if (!bd || !bd.classList.contains("open") || document.hidden) { raf = null; return; }
      raf = requestAnimationFrame(draw); if (now - lastMs < 33) return; lastMs = now;
      const cv = bd.querySelector("#vxBannerCanvas"), r = cv.getBoundingClientRect(); if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (cv.width !== Math.floor(r.width * dpr)) { cv.width = Math.floor(r.width * dpr); cv.height = Math.floor(r.height * dpr); }
      const c = cv.getContext("2d", { alpha: false }); c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const sd = SEEDS[si], cols = [sd.c1, sd.c2, sd.c3]; t += 0.032; c.fillStyle = "#060b16"; c.fillRect(0, 0, r.width, r.height);
      c.save(); c.globalCompositeOperation = "lighter";
      for (let l = 0; l < 4; l++) { c.beginPath(); for (let x = 0; x <= r.width; x += 8) { const nx = x / r.width, y = r.height * (0.36 + l * 0.1) + Math.sin(nx * (6 + l * 2) + t * (1.2 + l * 0.2)) * 18 * Math.sin(nx * Math.PI); if (x === 0) c.moveTo(x, y); else c.lineTo(x, y); } c.strokeStyle = cols[l % 3]; c.lineWidth = l === 0 ? 2.2 : 1.3; c.stroke(); }
      c.restore();
    }
    function openInfo(pIdx) {
      if (!bd) {
        bd = document.createElement("div"); bd.id = "pvxVexoraBackdrop"; bd.setAttribute("role", "dialog"); bd.setAttribute("aria-modal", "true");
        bd.innerHTML = `<div class="vx-card"><div class="vx-stage-wrap"><canvas id="vxBannerCanvas"></canvas><div class="vx-stage-hud"><div class="vx-top-row"><span class="vx-chip">PRIOVEX AUDIO ENGINE · v0.10</span><button type="button" class="vx-close" id="vxCloseBtn">✕ Close</button></div><div class="vx-title-row"><h3>VEXORA&trade;</h3><span class="vx-seed-readout" id="vxSeedReadout"></span></div></div></div><div class="vx-body"><p class="vx-lead"><strong style="color:#fff;">PRIOVEX VEXORA&trade;</strong> powers adaptive game audio, tactile Sound Playground instruments, and 3D binaural studios with neutral startup tones and zero-distortion mastering.</p><div class="vx-pillars-bar">${PILLARS.map((p, i) => `<button type="button" class="vx-p-btn${i===0?" active":""}" data-vxp="${i}">${p.label}</button>`).join("")}</div><div class="vx-detail-box" id="vxDetailBox"></div><div class="vx-foot-actions"><button type="button" class="vx-roll-btn" id="vxRollSeedBtn">&#8635; Roll Sample VEXORA&trade; Seed</button><a href="${BASE}/games.html" class="vx-launch-btn">Enter Games Arcade &rarr;</a></div><div class="vx-ip-line">VEXORA&trade; is proprietary audio technology of PRIOVEX&trade; / PRIOVEX | LABS&trade;.</div></div></div>`;
        document.body.appendChild(bd);
        const close = () => { bd.classList.remove("open"); if (raf) { cancelAnimationFrame(raf); raf = null; } };
        bd.querySelector("#vxCloseBtn").addEventListener("click", close);
        bd.addEventListener("click", (e) => { if (e.target === bd) close(); });
        bd.querySelector("#vxRollSeedBtn").addEventListener("click", () => { si = window.PRIOVEX_RNG.pickIndex(SEEDS.length, "vx_info_seed"); bd.querySelector("#vxSeedReadout").textContent = `Seed: ${SEEDS[si].name} · ${SEEDS[si].mode}`; });
        bd.querySelectorAll(".vx-p-btn").forEach((b) => b.addEventListener("click", () => { ap = Number(b.dataset.vxp) || 0; renderP(); }));
        window.addEventListener("keydown", (e) => { if (e.key === "Escape" && bd.classList.contains("open")) close(); });
      }
      if (typeof pIdx === "number") ap = pIdx;
      si = window.PRIOVEX_RNG.pickIndex(SEEDS.length, "vx_info_seed");
      bd.querySelector("#vxSeedReadout").textContent = `Seed: ${SEEDS[si].name} · ${SEEDS[si].mode}`;
      renderP(); bd.classList.add("open");
      if (!raf) raf = requestAnimationFrame(draw);
    }
    return { openInfo };
  })();

  // LUMAVEX™ Algorithmic Visual Engine & Dynamic Pop-Up Card (?)
  window.PRIOVEX_LUMAVEX = (function () {
    const HARMONIES = [
      { id: "analogous", name: "Analogous Nocturne", offsets: [0, 28, -24] },
      { id: "splitcomp", name: "Split-Comp Twilight", offsets: [0, 150, 210] },
      { id: "golden", name: "Golden-Angle Prism", offsets: [0, 137.5, 275] },
      { id: "triadic", name: "Triadic Studio", offsets: [0, 115, 235] },
      { id: "monolux", name: "Obsidian Mono-Lux", offsets: [0, 12, -10] }
    ];
    const ATMOSPHERES = [
      { id: "godrays", name: "Volumetric Shafts" }, { id: "caustics", name: "Acoustic Caustics" },
      { id: "nebula", name: "Harmonic Nebula" }, { id: "horizon", name: "Twilight Horizon" }
    ];
    const GEOMETRIES = [
      { id: "lissajous", name: "3D Lissajous Knot" }, { id: "phyllotaxis", name: "Golden Phyllotaxis" },
      { id: "chladni", name: "Chladni Nodal Plate" }, { id: "catenary", name: "Catenary Silk Harp" },
      { id: "mandala", name: "Sacred Symmetry" }, { id: "orbital", name: "Gyroscopic Rings" }
    ];
    function mulberry32(a) { let t = a >>> 0; return () => { t = (t + 0x6D2B79F5) >>> 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
    function hslToHex(h, s, l) {
      const hh = ((h % 360) + 360) % 360, ss = Math.max(0, Math.min(100, s)) / 100, ll = Math.max(0, Math.min(100, l)) / 100;
      const c = (1 - Math.abs(2 * ll - 1)) * ss, x = c * (1 - Math.abs(((hh / 60) % 2) - 1)), m = ll - c / 2;
      let r = 0, g = 0, b = 0;
      if (hh < 60) { r = c; g = x; } else if (hh < 120) { r = x; g = c; } else if (hh < 180) { g = c; b = x; }
      else if (hh < 240) { g = x; b = c; } else if (hh < 300) { r = x; b = c; } else { r = c; b = x; }
      const toH = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
      return "#" + toH(r) + toH(g) + toH(b);
    }
    function hexRgb(hex) { const cl = String(hex || "#38bdf8").replace("#", ""), n = parseInt(cl.length === 3 ? cl.split("").map((c) => c + c).join("") : cl, 16) || 0x38bdf8; return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }; }
    function rgbaHex(hex, a) { const { r, g, b } = hexRgb(hex); return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, a)).toFixed(3)})`; }

    function createSeed(seedInt) {
      const num = typeof seedInt === "number" ? (seedInt >>> 0) : window.PRIOVEX_RNG.u32(), rand = mulberry32(num);
      const harmony = typeof seedInt === "number" ? HARMONIES[Math.floor(rand() * HARMONIES.length)] : window.PRIOVEX_RNG.pickItem(HARMONIES, "lx_harmony");
      const atmosphere = typeof seedInt === "number" ? ATMOSPHERES[Math.floor(rand() * ATMOSPHERES.length)] : window.PRIOVEX_RNG.pickItem(ATMOSPHERES, "lx_atmos");
      const geometry = typeof seedInt === "number" ? GEOMETRIES[Math.floor(rand() * GEOMETRIES.length)] : window.PRIOVEX_RNG.pickItem(GEOMETRIES, "lx_geom");
      const baseHue = ([28, 38, 178, 198, 215, 258, 282, 332][Math.floor(rand() * 8)] + (rand() * 24 - 12) + 360) % 360;
      const sat = harmony.id === "monolux" ? (54 + rand() * 18) : (68 + rand() * 18);
      const h1 = (baseHue + harmony.offsets[0] + 360) % 360, h2 = (baseHue + harmony.offsets[1] + 360) % 360, h3 = (baseHue + harmony.offsets[2] + 360) % 360;
      const palette = { bg1: hslToHex(h1, 34, 11), bg2: hslToHex(h1, 42, 4), p1: hslToHex(h1, sat, 66), p2: hslToHex(h2, Math.min(86, sat + 4), 62), p3: hslToHex(h3, Math.min(90, sat + 8), 72) };
      const symmetry = [6, 8, 10, 12, 14][Math.floor(rand() * 5)], ratio = [[2,3],[3,4],[3,5],[4,5],[5,6]][Math.floor(rand() * 5)];
      const hash = "LMX-" + (num & 0xFFFF).toString(16).toUpperCase().padStart(4, "0");
      const particles = [];
      for (let i = 0; i < 60; i++) particles.push({ x: rand(), y: rand(), r: 1.0 + rand() * 2.1, ph: rand() * 6.28, vx: (rand() - 0.5) * 0.0005, vy: -0.0002 - rand() * 0.0005, ci: i % 3 });
      return { num, hash, harmony: harmony.name, harmonyId: harmony.id, atmosphere: atmosphere.name, atmosphereId: atmosphere.id, geometry: geometry.name, geometryId: geometry.id, symmetry, ratioA: ratio[0], ratioB: ratio[1], chladniN: 2 + Math.floor(rand() * 4), chladniM: 3 + Math.floor(rand() * 4), rayTilt: (rand() - 0.5) * 0.42, ringCount: 4 + Math.floor(rand() * 4), spinDir: rand() > 0.5 ? 1 : -1, flowFreq: 0.75 + rand() * 0.55, palette, particles };
    }

    function createStudioVariation(appId) {
      const seed = createSeed(), rand = mulberry32(seed.num ^ 0x9E3779B9);
      if (appId === "sunken-nave") {
        const hA = window.PRIOVEX_RNG.pickItem([188, 198, 212, 232, 168], "lx_nave_hue") + (rand() * 14 - 7), hB = (hA + 44 + rand() * 30) % 360;
        return { hash: seed.hash, label: seed.harmony + " · " + seed.atmosphere, c1: hexRgb(hslToHex(hA, 78, 56)), c2: hexRgb(hslToHex(hB, 74, 68)), c3: hexRgb(hslToHex((hA - 28 + 360) % 360, 72, 54)), rayCount: 4 + Math.floor(rand() * 4), roseSpokes: [8,10,12,16][Math.floor(rand()*4)], raySway: 18 + rand() * 26, spinSign: rand() > 0.5 ? 1 : -1 };
      }
      if (appId === "night-current") {
        const pairs = [{ h1: 188, h2: 28, name: "Sodium Cyan" }, { h1: 204, h2: 334, name: "Neon Dusk" }, { h1: 168, h2: 42, name: "Emerald Amber" }, { h1: 266, h2: 190, name: "Ultraviolet Mist" }];
        const p = pairs[window.PRIOVEX_RNG.pickIndex(4, "lx_nc_pair")];
        return { hash: seed.hash, label: p.name + " · " + seed.hash, c1: hexRgb(hslToHex(p.h1, 86, 58)), c2: hexRgb(hslToHex(p.h2, 88, 60)), skyBot: hslToHex(p.h1, 56, 13), rainTilt: 2.0 + rand() * 2.6, beaconOrbit: 0.22 + rand() * 0.1 };
      }
      const sm = window.PRIOVEX_RNG.pickItem([{ h1: 34, h2: 172, name: "Cremona Amber" }, { h1: 24, h2: 44, name: "Cedar Honey" }, { h1: 38, h2: 194, name: "Alpine Gold" }, { h1: 16, h2: 36, name: "Rosewood Flame" }], "lx_spruce_mode");
      return { hash: seed.hash, label: sm.name + " · " + seed.hash, c1: hexRgb(hslToHex(sm.h1, 86, 58)), c2: hexRgb(hslToHex(sm.h2, 62, 54)), ribCount: 8 + Math.floor(rand() * 5), swayAmp: 16 + rand() * 18, ringCount: 3 + Math.floor(rand() * 2) };
    }

    function render(ctx, W, H, t, seed, audio, opts) {
      if (!ctx || !seed) return;
      const a = audio || {}, sub = a.sub || 0.16, bass = a.bass || 0.16, mid = a.mid || 0.14, air = a.air || 0.10;
      const bins = a.bins || null, ptr = a.pointer || { x: 0.5, y: 0.5, active: false };
      const pal = (opts && opts.palette) || seed.palette, bloom = (opts && typeof opts.bloom === "number") ? opts.bloom : 1.0, partScale = (opts && typeof opts.particles === "number") ? opts.particles : 0.85;
      const cx = W * 0.5, cy = H * 0.5, minD = Math.min(W, H), cols = [pal.p1, pal.p2, pal.p3];
      const strokeGlow = (col, lw, alpha) => {
        if (bloom > 0.15) { ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = Math.min(0.34, 0.16 * bloom); ctx.strokeStyle = col; ctx.lineWidth = lw * (2.5 + bloom); ctx.stroke(); ctx.restore(); }
        ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.restore();
      };
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (let b = 0; b < 3; b++) {
        const bx = cx + Math.cos(t * 0.28 + b * 2.1) * W * 0.22, by = cy + Math.sin(t * 0.22 + b * 1.7) * H * 0.18, br = minD * (0.34 + sub * 0.14);
        const ng = ctx.createRadialGradient(bx, by, 4, bx, by, br); ng.addColorStop(0, rgbaHex(cols[b], 0.20 + bass * 0.12)); ng.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = ng; ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      const rad = minD * (0.30 + sub * 0.09);
      if (seed.geometryId === "lissajous") {
        for (let k = 0; k < 3; k++) {
          ctx.beginPath(); const phase = t * (0.65 + k * 0.14) * seed.spinDir + k * 0.8, rs = rad * (0.76 + k * 0.14);
          for (let i = 0; i <= 120; i++) { const u = (i / 120) * Math.PI * 2, bv = bins ? bins[i % bins.length] : 0.14, rr = rs * (1 + bv * 0.25); const x = cx + Math.sin(u * seed.ratioA + phase) * rr * 1.12, y = cy + Math.sin(u * seed.ratioB - phase * 0.7) * rr * 0.82; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
          strokeGlow(cols[k], 1.7 - k * 0.25, 0.82 - k * 0.14);
        }
      } else if (seed.geometryId === "phyllotaxis") {
        const ga = 2.399963229728653, cnt = Math.min(150, Math.max(64, Math.round(115 * Math.max(0.45, partScale))));
        ctx.save(); ctx.globalCompositeOperation = "lighter";
        for (let i = 1; i <= cnt; i++) { const f = i / cnt, ang = i * ga + t * 0.35 * seed.spinDir, r = Math.sqrt(f) * rad * (1.26 + sub * 0.2); ctx.fillStyle = cols[i % 3]; ctx.globalAlpha = (1 - f * 0.55) * (0.55 + mid * 0.4); ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 2.0 + (1 - f) * 3.2, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      } else {
        for (let r = 0; r < seed.ringCount; r++) {
          const rr = minD * (0.14 + r * 0.068) * (1 + sub * 0.12), tilt = 0.32 + 0.38 * Math.sin(t * 0.55 + r * 0.9), rot = t * (0.24 + r * 0.07) * (r % 2 === 0 ? 1 : -1) * seed.spinDir;
          ctx.beginPath(); ctx.ellipse(cx, cy, rr * 1.3, rr * tilt, rot, 0, Math.PI * 2); strokeGlow(cols[r % 3], 1.5, 0.75 - r * 0.07);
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
      { label: "01 Color Harmony", title: "Algorithmic Color Harmony Grammar", body: "Synthesizes dark-obsidian-calibrated palettes from 5 color harmony rules so random games, studios, and tools never clash.", spec: "Mulberry32 PRNG · PRIOVEX_RNG Anti-Repeat" },
      { label: "02 3-Layer Art", title: "Multi-Layer Procedural Composer", body: "Independently composes an Atmospheric Field, Harmonic Geometry Core, and Kinetic Particle Layer.", spec: "4 Atmospheres × 6 Geometries × N-Fold Symmetry" },
      { label: "03 State Coupling", title: "Audio & Game-State Reactivity", body: "Drives visual motion and lighting from live game physics, combos, pointer input, or audio envelopes with zero jitter.", spec: "Sub/Mid/Air & Game-State Envelopes" },
      { label: "04 60fps Budget", title: "Blazing-Fast GPU Rendering", body: "Zero ctx.filter, zero backdrop-filter blur over canvases, zero per-frame shadowBlur, DPR capped at 1.5x.", spec: "60fps Capped DPR · 0% Idle CPU" }
    ];
    let modal = null, rafId = null, lastMs = 0, animT = 0, ap = 0, pSeed = null;
    function syncDna() { if (!modal || !pSeed) return; modal.querySelector("#lxSeedHash").textContent = pSeed.hash; modal.querySelector("#lxDnaStrip").innerHTML = `<span class="lx-dna-chip">Harmony: ${pSeed.harmony}</span><span class="lx-dna-chip">Field: ${pSeed.atmosphere}</span><span class="lx-dna-chip">Core: ${pSeed.geometry}</span><span class="lx-dna-chip">${pSeed.symmetry}-Fold</span>`; }
    function renderP() { const p = PILLARS[ap]; modal.querySelectorAll(".vx-p-btn").forEach((b, i) => b.classList.toggle("active", i === ap)); modal.querySelector("#lxDetailBox").innerHTML = `<strong>${p.title}</strong><p>${p.body}</p><span class="vx-spec-tag">${p.spec}</span>`; }
    function draw(now) {
      if (!modal || !modal.classList.contains("open") || document.hidden) { rafId = null; return; }
      rafId = requestAnimationFrame(draw); if (now - lastMs < 33) return; lastMs = now;
      const cv = modal.querySelector("#lxPreviewCanvas"), r = cv.getBoundingClientRect(); if (!r.width || !r.height || !pSeed) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (cv.width !== Math.floor(r.width * dpr)) { cv.width = Math.floor(r.width * dpr); cv.height = Math.floor(r.height * dpr); }
      const c = cv.getContext("2d", { alpha: false }); c.setTransform(dpr, 0, 0, dpr, 0, 0); animT += 0.028;
      const bg = c.createRadialGradient(r.width * 0.5, r.height * 0.5, 4, r.width * 0.5, r.height * 0.5, r.width * 0.72);
      bg.addColorStop(0, pSeed.palette.bg1); bg.addColorStop(1, pSeed.palette.bg2); c.fillStyle = bg; c.fillRect(0, 0, r.width, r.height);
      render(c, r.width, r.height, animT, pSeed, { sub: 0.22 + 0.14 * Math.sin(animT * 1.8), mid: 0.22 + 0.12 * Math.cos(animT * 1.2) }, { bloom: 0.85, particles: 0.7 });
    }
    function openInfo(pIdx) {
      if (!modal) {
        modal = document.createElement("div"); modal.id = "pvxLumavexBackdrop"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
        modal.innerHTML = `<div class="vx-card" style="border-color:rgba(192,132,252,0.48);"><div class="vx-stage-wrap" style="height:136px;border-bottom-color:rgba(192,132,252,0.28);"><canvas id="lxPreviewCanvas"></canvas><div class="vx-stage-hud"><div class="vx-top-row"><span class="vx-chip" style="border-color:rgba(192,132,252,0.45);color:#e9d5ff;">ALGORITHMIC VISUAL ENGINE · v0.10</span><button type="button" class="vx-close" id="lxCloseBtn">✕ Close</button></div><div class="vx-title-row"><h3 style="background:linear-gradient(90deg,#fdf2f8 0%,#f472b6 36%,#c084fc 68%,#38bdf8 100%);-webkit-background-clip:text;background-clip:text;color:transparent;">LUMAVEX&trade;</h3><span class="vx-seed-readout" id="lxSeedHash" style="color:#e9d5ff;"></span></div></div></div><div class="vx-body"><p class="vx-lead"><strong style="color:#fff;">PRIOVEX LUMAVEX&trade;</strong> synthesizes harmonious, 60fps multi-layer worlds for PRIOVEX games, Sound Playground instruments, and flagship studios on every startup.</p><div class="lx-dna-strip" id="lxDnaStrip"></div><div class="vx-pillars-bar">${PILLARS.map((p, i) => `<button type="button" class="vx-p-btn${i===0?" active":""}" data-lxp="${i}">${p.label}</button>`).join("")}</div><div class="vx-detail-box" id="lxDetailBox" style="border-color:rgba(192,132,252,0.24);"></div><div class="vx-foot-actions"><button type="button" class="vx-roll-btn" id="lxMutateBtn" style="border-color:rgba(192,132,252,0.6);background:rgba(192,132,252,0.16);color:#f3e8ff;">&#8635; Mutate Live Visual Seed</button><a href="${BASE}/games.html" class="vx-launch-btn" style="background:linear-gradient(135deg,#c084fc,#38bdf8);">Enter Games Arcade &rarr;</a></div><div class="vx-ip-line">LUMAVEX&trade; is proprietary visual technology of PRIOVEX&trade; / PRIOVEX | LABS&trade;.</div></div></div>`;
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
    return { createSeed, createStudioVariation, render, openInfo };
  })();

  // Registry, Fullscreen, Tutorial, Tactile, Legal, Telemetry
  async function loadRegistry() {
    try { const r = await fetch(BASE + "/apps-registry.json", { cache: "no-cache" }); if (r.ok) { const d = await r.json(); if (d && Array.isArray(d.apps)) return d; } } catch (e) {}
    return FALLBACK_REGISTRY;
  }
  function toggleFullscreen(el) {
    const doc = document, target = el || doc.documentElement;
    if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
      if (target.requestFullscreen) target.requestFullscreen().catch(() => {});
      else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen();
    } else {
      if (doc.exitFullscreen) doc.exitFullscreen().catch(() => {});
      else if (doc.webkitExitFullscreen) doc.webkitExitFullscreen();
    }
  }
  function createTutorialController(appMeta) {
    const steps = (appMeta && Array.isArray(appMeta.tutorial) && appMeta.tutorial.length) ? appMeta.tutorial : [{ title: (appMeta && appMeta.title) || "PRIOVEX | LABS", body: "Touch or interact directly with the stage. Powered by VEXORA™ and LUMAVEX™." }];
    let idx = 0, backdrop = document.getElementById("pvxTutorialBackdrop");
    if (!backdrop) {
      backdrop = document.createElement("div"); backdrop.id = "pvxTutorialBackdrop"; backdrop.setAttribute("role", "dialog"); backdrop.setAttribute("aria-modal", "true");
      backdrop.innerHTML = `<div class="pvx-tut-card"><div class="pvx-tut-top"><a class="pvx-tut-brand" href="${HOME_HREF}" target="_top"><img src="${LOGO_WIDE_SRC}" alt="PRIOVEX | LABS" /></a><span class="pvx-tut-step-badge" id="pvxTutStepBadge">1 / 1</span></div><h3 class="pvx-tut-title" id="pvxTutTitle"></h3><p class="pvx-tut-body" id="pvxTutBody"></p><div class="pvx-tut-dots" id="pvxTutDots"></div><div class="pvx-tut-actions"><button type="button" class="pvx-tut-btn" id="pvxTutSkip">✕ Close</button><div style="display:flex;gap:8px;"><button type="button" class="pvx-tut-btn" id="pvxTutPrev">Back</button><button type="button" class="pvx-tut-btn primary" id="pvxTutNext">Next</button></div></div></div>`;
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
      document.getElementById("pvxTutNext").textContent = idx === steps.length - 1 ? "Done" : "Next";
    };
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
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      if (!_tacCtx) _tacCtx = new AC(); if (_tacCtx.state === "suspended") _tacCtx.resume();
      const now = _tacCtx.currentTime, o = _tacCtx.createOscillator(), g = _tacCtx.createGain();
      o.type = "sine"; o.frequency.setValueAtTime(kind === "heavy" ? 118 : 165, now); o.frequency.exponentialRampToValueAtTime(52, now + 0.04);
      g.gain.setValueAtTime(0.05, now); g.gain.exponentialRampToValueAtTime(0.0008, now + 0.045);
      o.connect(g).connect(_tacCtx.destination); o.start(now); o.stop(now + 0.05);
    } catch (e) {}
  }

  function openLegalModal() {
    let modal = document.getElementById("pvxLegalBackdrop");
    if (!modal) {
      modal = document.createElement("div"); modal.id = "pvxLegalBackdrop"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
      modal.style.cssText = "position:fixed;inset:0;z-index:100001;background:rgba(2,6,14,0.88);display:flex;align-items:center;justify-content:center;padding:18px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;";
      modal.innerHTML = `<div style="width:min(540px,100%);max-height:85vh;overflow-y:auto;background:linear-gradient(155deg,#0d1628 0%,#060b16 100%);border:1px solid rgba(56,189,248,0.34);border-radius:18px;padding:22px;color:#e6f3ff;box-shadow:0 24px 64px rgba(0,0,0,0.75);"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;"><strong style="font-size:0.95rem;letter-spacing:0.08em;text-transform:uppercase;color:#38bdf8;">Legal, Intellectual Property &amp; Disclaimers</strong><button type="button" id="pvxLegalClose" style="background:rgba(15,23,42,0.9);border:1px solid rgba(148,163,184,0.28);color:#e2e8f0;border-radius:999px;padding:5px 12px;font-size:0.78rem;font-weight:700;cursor:pointer;">✕ Close</button></div><div style="font-size:0.83rem;line-height:1.62;color:#cbd5e1;display:flex;flex-direction:column;gap:11px;"><p><strong style="color:#f8fafc;">1. Ownership &amp; Copyright:</strong> &copy; 2026 PRIOVEX&trade; / PRIOVEX | LABS&trade;. All rights reserved worldwide. VEXORA&trade; Audio Engine, LUMAVEX&trade; Algorithmic Visual Engine, Aether&trade;, Nullspace&trade;, Pulse Drift&trade;, Velvet Voltage&trade;, The Sunken Nave&trade;, Night Current&trade;, Inside the Spruce&trade;, and all source code and assets are protected under U.S. and international copyright law.</p><p><strong style="color:#f8fafc;">2. Non-Advisory &amp; Safety Notice:</strong> Financial tools under markets.priovex.app are strictly informational. Use comfortable audio volume and stop if you experience light sensitivity. Provided &ldquo;AS IS&rdquo;. See <a href="${BASE}/privacy.html" style="color:#38bdf8;text-decoration:underline;">Privacy Policy</a>.</p></div></div>`;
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
          if (body) body.innerHTML = `<div>FPS: <strong style="color:#22d3ee;">${_fps}</strong></div><div>LANG: <strong style="color:#c084fc;">${window.PRIOVEX_I18N.getLang().toUpperCase()}</strong></div><div>VIEW: <strong>${window.innerWidth}×${window.innerHeight}</strong></div><div>CORE: <strong style="color:#34d399;">v0.10</strong></div><div>HEAP: <strong>${mem}</strong></div><div>HOST: <strong>${location.hostname||"local"}</strong></div>`;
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
      const hit = e.target.closest("button, a, [role='button'], .studio-card, .pg-card, .game-card, .monkey-stage-card, [data-vexora-info], [data-lumavex-info]");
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

    // Hydrate any dedicated #priovexLangSlot on hub/games/playground headers
    const langSlot = document.getElementById("priovexLangSlot");
    if (langSlot && !langSlot.querySelector(".pvx-lang-sel")) {
      langSlot.appendChild(window.PRIOVEX_I18N.buildLangSelect());
    }

    let reg = FALLBACK_REGISTRY;
    const getCatalog = () => (reg.apps || []).concat(reg.games || []);
    window.PRIOVEX_HUB = {
      version: reg.hubVersion || "0.10",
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
        reg = fresh;
        window.PRIOVEX_HUB.registry = fresh;
        window.PRIOVEX_HUB.version = fresh.hubVersion || "0.10";
        document.dispatchEvent(new CustomEvent("priovex:ready", { detail: fresh }));
      }
    }).catch(() => {});
  }

  window.PRIOVEX_HUB = {
    version: FALLBACK_REGISTRY.hubVersion || "0.10",
    registry: FALLBACK_REGISTRY,
    loadRegistry, toggleFullscreen, exitToHub,
    openTutorialFor: (id) => {
      const f = (FALLBACK_REGISTRY.apps || []).concat(FALLBACK_REGISTRY.games || []).find((a) => a.id === id);
      createTutorialController(f || { title: "PRIOVEX | LABS" }).open(0);
    }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bootCore);
  else bootCore();
})();
