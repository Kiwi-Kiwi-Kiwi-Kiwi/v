/**
 * ============================================================================
 * Vanshi Claw Machine — Ironwood Special Card Renderer + Blue Scratch Reveal
 * ============================================================================
 */
(function () {
  "use strict";

  const prizeId = String(window.PRIZE_ID || "1");
  const prizes = window.VANSHI_PRIZES || {};
  const prize = prizes[prizeId] || prizes["1"];
  if (!prize) return;

  const faction = prize.faction === "ironclad" ? "ironclad" : "woodwalker";
  const boxSize = prize.boxSize === "tall" ? "tall" : "standard";

  const stageEl = document.getElementById("stage");
  const cardWrapEl = document.getElementById("card-wrap");
  const cardEl = document.getElementById("ironwood-card");
  const canvasEl = document.getElementById("scratch-canvas");
  const resetBtn = document.getElementById("reset-btn");

  if (!cardWrapEl || !cardEl || !canvasEl) return;

  /* ------------------------------------------------------------------------
     1. Exact Vector Iconography from Official Ironwood Rulebook (page 19)
     ------------------------------------------------------------------------ */
  function statIconsMarkup() {
    const damageSvg = `
      <svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M5.1 3.4L4.2 6.8l2.2 1.2-.5-2.1 11.9 14.3 1.4-1.2L6.7 4.4l2.1.4-3.7-1.4z"/>
        <path d="M18.1 3.6l2.8 2.8-.9 1-1.3-.9-1.9 1.9 1 .9-1.1 1.1-1.1-1-8.9 9.9-1.4-1.3 8.9-9.9-1-1.1 1.1-1.1.9 1 1.9-1.9-.9-1.3 1-1.1z"/>
      </svg>`;

    const defenseSvg = `
      <svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.2 4.2h15.6v7.1c0 5-3.4 8.5-7.8 9.9-4.4-1.4-7.8-4.9-7.8-9.9V4.2z"
              fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M6.4 6.2h2.2v10.2c-.9-.9-1.7-2.2-2.2-3.9V6.2zm3.7 0h2.1v12.4c-.7-.3-1.4-.7-2.1-1.3V6.2zm3.6 0h3.9v5.2c0 2.7-1.5 5-3.9 6.3V6.2z"
              fill="currentColor" opacity="0.92"/>
      </svg>`;

    const dominanceSvg = `
      <svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5.6 3.5L12 20.8l1.6-.6L7.2 3z" fill="currentColor"/>
        <path d="M7.6 4.4l12 2.4-7.9 6.9z" fill="currentColor" opacity="0.95"/>
        <path d="M11.6 5.2l2.1.4-2.1 5.6-1.4-1.5z" fill="rgba(24,20,18,0.45)"/>
        <path d="M15.1 5.9l1.8.4-1.9 3.9-1.1-.8z" fill="rgba(24,20,18,0.45)"/>
      </svg>`;

    return { damageSvg, defenseSvg, dominanceSvg };
  }

  /* ------------------------------------------------------------------------
     2. Rectangular Ironwood Special Card Frames (Adaptive Box Height)
     ------------------------------------------------------------------------ */
  function buildIroncladFrameSvg(sizeMode) {
    // boxTop = 332 for "standard" (67.8%), or 281 for "tall" (57.3%)
    const bt = sizeMode === "tall" ? 281 : 332;
    const tabTop = bt - 52;
    const tabMid = bt - 36;
    const tabBot = bt + 6;
    const spurTop = bt + 22;

    return `
      <svg class="card-frame-svg" viewBox="0 0 350 490" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="icBanner" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#dfe2dc"/>
            <stop offset="50%" stop-color="#c9ceca"/>
            <stop offset="100%" stop-color="#d8dbd6"/>
          </linearGradient>
          <linearGradient id="icPennant" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#2e3540"/>
            <stop offset="65%" stop-color="#20262f"/>
            <stop offset="100%" stop-color="#171c24"/>
          </linearGradient>
          <linearGradient id="icBox" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#e1e7e5"/>
            <stop offset="55%" stop-color="#cfd8d5"/>
            <stop offset="100%" stop-color="#dce2e0"/>
          </linearGradient>
          <linearGradient id="icTab" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#cfd3cf"/>
            <stop offset="100%" stop-color="#a8aeaa"/>
          </linearGradient>
        </defs>

        <!-- Rectangular card outer border matching 12px corners -->
        <rect x="0.8" y="0.8" width="348.4" height="488.4" rx="11.5" ry="11.5" fill="none" stroke="#141920" stroke-width="2.4"/>

        <!-- Middle-right solo-icon shoulder tabs (behind lower effect box) -->
        <g>
          <polygon points="231,${tabMid} 254,${tabTop} 277,${tabMid} 277,${tabBot} 231,${tabBot}" fill="url(#icTab)" stroke="#212831" stroke-width="1.6"/>
          <polygon points="235,${tabMid + 1.5} 254,${tabTop + 4.5} 273,${tabMid + 1.5} 273,${tabBot - 4} 235,${tabBot - 4}" fill="none" stroke="#edf1ef" stroke-width="0.8" opacity="0.75"/>
          <polygon points="242,${tabMid + 26} 254,${tabMid + 1} 266,${tabMid + 26}" fill="#232a32"/>
          <polygon points="249.5,${tabMid + 21} 254,${tabMid + 11.5} 258.5,${tabMid + 21}" fill="none" stroke="#dde3e0" stroke-width="0.9"/>

          <polygon points="282,${tabMid} 305,${tabTop} 328,${tabMid} 328,${tabBot} 282,${tabBot}" fill="url(#icTab)" stroke="#212831" stroke-width="1.6"/>
          <polygon points="286,${tabMid + 1.5} 305,${tabTop + 4.5} 324,${tabMid + 1.5} 324,${tabBot - 4} 286,${tabBot - 4}" fill="none" stroke="#edf1ef" stroke-width="0.8" opacity="0.75"/>
          <polygon points="293,${tabMid + 26} 305,${tabMid + 1} 317,${tabMid + 26}" fill="#8b3730"/>
          <circle cx="305" cy="${tabMid + 18}" r="3.4" fill="none" stroke="#f0e8e4" stroke-width="0.9"/>
        </g>

        <!-- Lower Effect Box (chamfered top corners, flush bottom) -->
        <g>
          <polygon points="12,${spurTop} 16,${bt + 18} 16,490 12,490" fill="#232b34"/>
          <polygon points="338,${spurTop} 334,${bt + 18} 334,490 338,490" fill="#232b34"/>
          <polygon points="16,${bt + 18} 34,${bt} 316,${bt} 334,${bt + 18} 334,490 16,490"
                   fill="url(#icBox)" stroke="#202831" stroke-width="2.1" stroke-linejoin="miter"/>
          <polygon points="19.5,${bt + 19.5} 35.5,${bt + 3.5} 314.5,${bt + 3.5} 330.5,${bt + 19.5} 330.5,487.5 19.5,487.5"
                   fill="none" stroke="#f4f8f7" stroke-width="1.1"/>
          <polygon points="22.5,${bt + 21} 37,${bt + 6.5} 313,${bt + 6.5} 327.5,${bt + 21} 327.5,485 22.5,485"
                   fill="none" stroke="#4f5b67" stroke-width="0.9"/>

          <!-- Centered Special Card Diamond Crest -->
          <polygon points="175,${bt - 15} 190,${bt} 175,${bt + 15} 160,${bt}" fill="#d3dad7" stroke="#202831" stroke-width="1.8"/>
          <polygon points="175,${bt - 10.8} 185.8,${bt} 175,${bt + 10.8} 164.2,${bt}" fill="#3a2f29" stroke="#f1f5f4" stroke-width="0.9"/>
        </g>

        <!-- Top Title Banner -->
        <g>
          <polygon points="17,36 33,20 348.5,20 348.5,52 33,52"
                   fill="url(#icBanner)" stroke="#1d242c" stroke-width="2" stroke-linejoin="miter"/>
          <polygon points="21,36 34.5,22.8 346,22.8 346,49.2 34.5,49.2"
                   fill="none" stroke="#f3f5f1" stroke-width="1"/>
          <polygon points="24.5,36 36,25 344,25 344,47 36,47"
                   fill="none" stroke="#515c67" stroke-width="0.8"/>
          <polygon points="24.5,36 29.5,31.5 34.5,36 29.5,40.5" fill="#252d36"/>
        </g>

        <!-- Top-Right Vertical Combat Pennant + Metallic Fringe -->
        <g>
          <g stroke="#9ba6b4" stroke-width="0.95" opacity="0.62">
            <line x1="278" y1="149" x2="278" y2="158"/>
            <line x1="284" y1="154" x2="284" y2="165"/>
            <line x1="290" y1="159" x2="290" y2="171"/>
            <line x1="296" y1="164" x2="296" y2="177"/>
            <line x1="302" y1="169" x2="302" y2="183"/>
            <line x1="308" y1="164" x2="308" y2="177"/>
            <line x1="314" y1="159" x2="314" y2="171"/>
            <line x1="320" y1="154" x2="320" y2="165"/>
            <line x1="326" y1="149" x2="326" y2="158"/>
          </g>
          <polygon points="271,14 333,14 333,146 302,174 271,146"
                   fill="url(#icPennant)" stroke="#12161c" stroke-width="1.8"/>
          <polygon points="274.5,17.5 329.5,17.5 329.5,144 302,169 274.5,144"
                   fill="none" stroke="#8a95a3" stroke-width="0.95"/>
          <rect x="269" y="12.5" width="66" height="4.5" rx="1.2" fill="#2c333d" stroke="#11151b" stroke-width="1"/>
        </g>
      </svg>`;
  }

  function buildWoodwalkerFrameSvg(sizeMode) {
    // bt = 332 for "standard" or 281 for "tall"
    const bt = sizeMode === "tall" ? 281 : 332;
    const tabArchTop = bt - 48;
    const tabPeak = bt - 58;
    const tabBot = bt + 4;

    return `
      <svg class="card-frame-svg" viewBox="0 0 350 490" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="wwBanner" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#dec9ab"/>
            <stop offset="50%" stop-color="#cab18e"/>
            <stop offset="100%" stop-color="#d8c2a1"/>
          </linearGradient>
          <linearGradient id="wwPennant" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#604233"/>
            <stop offset="55%" stop-color="#4e3427"/>
            <stop offset="100%" stop-color="#3c261b"/>
          </linearGradient>
          <linearGradient id="wwBox" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#e3d1b6"/>
            <stop offset="55%" stop-color="#cfb897"/>
            <stop offset="100%" stop-color="#dcc7a7"/>
          </linearGradient>
          <linearGradient id="wwTab" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#cebc9f"/>
            <stop offset="100%" stop-color="#b59e80"/>
          </linearGradient>
        </defs>

        <!-- Rectangular card perimeter border matching 12px corners -->
        <rect x="0.8" y="0.8" width="348.4" height="488.4" rx="11.5" ry="11.5" fill="none" stroke="#2c1d13" stroke-width="2.4"/>

        <!-- Middle-left solo-icon shoulder tabs (behind lower effect box) -->
        <g>
          <path d="M21,${tabArchTop} Q44,${tabPeak} 67,${tabArchTop} L67,${tabBot} L21,${tabBot} Z" fill="url(#wwTab)" stroke="#4c3525" stroke-width="1.6"/>
          <path d="M24,${tabArchTop + 2.5} Q44,${tabPeak + 4} 64,${tabArchTop + 2.5} L64,${tabBot - 4} L24,${tabBot - 4} Z" fill="none" stroke="#f1e4cf" stroke-width="0.8" opacity="0.7"/>
          <polygon points="34,${tabArchTop + 14} 54,${tabArchTop + 14} 44,${tabArchTop + 37}" fill="#6b2c25"/>
          <polygon points="40,${tabArchTop + 19.5} 48,${tabArchTop + 19.5} 44,${tabArchTop + 28.5}" fill="none" stroke="#f0e4d6" stroke-width="0.9"/>

          <path d="M72,${tabArchTop} Q95,${tabPeak} 118,${tabArchTop} L118,${tabBot} L72,${tabBot} Z" fill="url(#wwTab)" stroke="#4c3525" stroke-width="1.6"/>
          <path d="M75,${tabArchTop + 2.5} Q95,${tabPeak + 4} 115,${tabArchTop + 2.5} L115,${tabBot - 4} L75,${tabBot - 4} Z" fill="none" stroke="#f1e4cf" stroke-width="0.8" opacity="0.7"/>
          <polygon points="85,${tabArchTop + 14} 105,${tabArchTop + 14} 95,${tabArchTop + 37}" fill="#6b2c25"/>
          <polygon points="91,${tabArchTop + 19.5} 99,${tabArchTop + 19.5} 95,${tabArchTop + 28.5}" fill="none" stroke="#f0e4d6" stroke-width="0.9"/>
        </g>

        <!-- Lower Effect Box with upward organic corner horns & Special Card peak -->
        <g>
          <path d="M16,${bt - 3} L26,${bt + 2} L324,${bt + 2} L334,${bt - 3} L334,490 L16,490 Z"
                fill="url(#wwBox)" stroke="#4b3323" stroke-width="2.1" stroke-linejoin="round"/>
          <path d="M19.5,${bt + 2} L27.5,${bt + 5.5} L322.5,${bt + 5.5} L330.5,${bt + 2} L330.5,487.5 L19.5,487.5 Z"
                fill="none" stroke="#f7ebd8" stroke-width="1"/>
          <path d="M22.5,${bt + 7} L327.5,${bt + 7} L327.5,485 L22.5,485 Z"
                fill="none" stroke="#7d5d44" stroke-width="0.85"/>

          <!-- Centered Woodwalker Special Card Peaked Diamond Crest -->
          <polygon points="175,${bt - 13} 188,${bt + 2} 175,${bt + 12} 162,${bt + 2}" fill="#d9c3a3" stroke="#4b3323" stroke-width="1.7"/>
          <polygon points="175,${bt - 8} 181.5,${bt + 0.5} 175,${bt + 7} 168.5,${bt + 0.5}" fill="#523929" stroke="#f6ead5" stroke-width="0.8"/>
        </g>

        <!-- Top Title Banner -->
        <g>
          <polygon points="1.5,20 317,20 333,36 317,52 1.5,52"
                   fill="url(#wwBanner)" stroke="#4a3323" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="4,22.8 315.5,22.8 329,36 315.5,49.2 4,49.2"
                   fill="none" stroke="#f6ead6" stroke-width="1"/>
          <polygon points="6,25 314,25 325.5,36 314,47 6,47"
                   fill="none" stroke="#856549" stroke-width="0.8"/>
          <polygon points="315.5,36 320.5,31.5 325.5,36 320.5,40.5" fill="#4f3728"/>
        </g>

        <!-- Top-Left Vertical Bark Combat Pennant -->
        <g>
          <path d="M17,13 L79,13 L79,151 L55,156 L45,194 L35,163 L24,173 L17,154 Z"
                fill="url(#wwPennant)" stroke="#2e1d14" stroke-width="1.8" stroke-linejoin="round"/>
          <g stroke="#342016" stroke-width="0.9" opacity="0.5">
            <line x1="25" y1="20" x2="25" y2="161"/>
            <line x1="46" y1="18" x2="46" y2="180"/>
            <line x1="69" y1="22" x2="69" y2="147"/>
          </g>
          <path d="M20.5,16.5 L75.5,16.5 L75.5,148 L54,152.5 L45,185 L36,158 L25,167 L20.5,152 Z"
                fill="none" stroke="#b59776" stroke-width="0.9" opacity="0.78"/>
          <rect x="15" y="12" width="66" height="4.2" rx="1.2" fill="#4a3124" stroke="#281810" stroke-width="0.9"/>
        </g>
      </svg>`;
  }

  /* ------------------------------------------------------------------------
     3. Safe Text Formatter (**bold**, *italic*, {constantine} spend icon)
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function formatRuleText(raw) {
    let out = escapeHtml(raw);
    out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*(.+?)\*/g, "<em>$1</em>");
    out = out.replace(
      /\{constantine\}/g,
      '<img class="currency-icon" src="../art/constantine.png?v=3" alt="Constantine" title="Spend 1 Constantine" draggable="false">'
    );
    return out;
  }

  /* ------------------------------------------------------------------------
     4. Mount Complete Card DOM Inside #ironwood-card
     ------------------------------------------------------------------------ */
  const { damageSvg, defenseSvg, dominanceSvg } = statIconsMarkup();
  const stats = prize.stats || { damage: "–", defense: "–", dominance: "–" };

  let themeSlotHtml = "";
  if (prize.themeSlot) {
    const val = (prize.themeSlot.value || "").trim();
    themeSlotHtml = `
      <div class="effect-theme-slot">
        <span class="theme-label">${escapeHtml(prize.themeSlot.label)}:</span>
        ${val ? `<span class="theme-value">${formatRuleText(val)}</span>` : `<span class="theme-blank" aria-label="Theme blank space"></span>`}
      </div>`;
  }

  const effectsHtml = (prize.effects || []).map((eff) => {
    const cls = eff.placeholder ? "effect-text is-placeholder" : "effect-text";
    const kw = eff.keyword ? `<span class="effect-keyword">${formatRuleText(eff.keyword)}</span>` : "";
    return `<p class="effect-line">${kw}<span class="${cls}">${formatRuleText(eff.text)}</span></p>`;
  }).join("");

  cardEl.dataset.faction = faction;
  cardEl.dataset.box = boxSize;
  cardEl.innerHTML = `
    <img class="card-art" src="${prize.art}" alt="${escapeHtml(prize.title)}" draggable="false">
    ${faction === "ironclad" ? buildIroncladFrameSvg(boxSize) : buildWoodwalkerFrameSvg(boxSize)}
    <div class="card-title-box">
      <h1 class="card-title-text">${escapeHtml(prize.title)}</h1>
    </div>
    <div class="card-stats-col" aria-label="Combat values">
      <div class="stat-row">${damageSvg}<span class="stat-val">${escapeHtml(stats.damage)}</span></div>
      <div class="stat-row">${defenseSvg}<span class="stat-val">${escapeHtml(stats.defense)}</span></div>
      <div class="stat-row">${dominanceSvg}<span class="stat-val">${escapeHtml(stats.dominance)}</span></div>
    </div>
    <div class="card-effects-box">
      ${themeSlotHtml}
      <div class="effect-list">${effectsHtml}</div>
    </div>
    <span class="card-serial">${escapeHtml(prize.code || "")}</span>
  `;

  /* ------------------------------------------------------------------------
     5. Deep Vibrant Blue Foil Scratch-Off Layer + Pointer Brush Physics
     ------------------------------------------------------------------------ */
  const GRID_W = 40;
  const GRID_H = 56;
  let coverage = new Uint8Array(GRID_W * GRID_H);
  let clearedCount = 0;
  let isDrawing = false;
  let isRevealed = false;
  let lastPt = null;
  let lastFleckAt = 0;

  let canvasW = 350;
  let canvasH = 490;
  let dpr = 1;
  let ctx = canvasEl.getContext("2d");

  function paintBlueFoil() {
    const rect = cardWrapEl.getBoundingClientRect();
    canvasW = Math.max(200, Math.round(rect.width));
    canvasH = Math.max(280, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvasEl.width = Math.round(canvasW * dpr);
    canvasEl.height = Math.round(canvasH * dpr);

    ctx = canvasEl.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    const bg = ctx.createLinearGradient(0, 0, canvasW, canvasH);
    bg.addColorStop(0, "#1d5bf7");
    bg.addColorStop(0.38, "#0f3ec9");
    bg.addColorStop(0.75, "#092ca1");
    bg.addColorStop(1, "#061e78");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvasW, canvasH);

    const bloom = ctx.createRadialGradient(
      canvasW * 0.5, canvasH * 0.42, canvasW * 0.05,
      canvasW * 0.5, canvasH * 0.45, canvasW * 0.72
    );
    bloom.addColorStop(0, "rgba(86, 152, 255, 0.34)");
    bloom.addColorStop(1, "rgba(4, 18, 72, 0.25)");
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, canvasW, canvasH);

    ctx.save();
    for (let i = -canvasH; i < canvasW + canvasH; i += 5) {
      ctx.strokeStyle = (i % 10 === 0)
        ? "rgba(182, 214, 255, 0.055)"
        : "rgba(3, 14, 58, 0.075)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - canvasH * 0.65, canvasH);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    let seed = 4219;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 420; i++) {
      const rx = nextRand() * canvasW;
      const ry = nextRand() * canvasH;
      const alpha = 0.06 + nextRand() * 0.14;
      ctx.fillStyle = nextRand() > 0.35
        ? `rgba(180, 215, 255, ${alpha.toFixed(3)})`
        : `rgba(5, 20, 82, ${alpha.toFixed(3)})`;
      ctx.fillRect(rx, ry, 1.5, 1.5);
    }
    ctx.restore();

    const pad = Math.round(canvasW * 0.048);
    ctx.strokeStyle = "rgba(164, 204, 255, 0.34)";
    ctx.lineWidth = 1.25;
    ctx.strokeRect(pad, pad, canvasW - pad * 2, canvasH - pad * 2);

    ctx.strokeStyle = "rgba(164, 204, 255, 0.14)";
    ctx.lineWidth = 1;
    ctx.strokeRect(pad + 5, pad + 5, canvasW - (pad + 5) * 2, canvasH - (pad + 5) * 2);
  }

  function resetScratchLayer() {
    coverage = new Uint8Array(GRID_W * GRID_H);
    clearedCount = 0;
    isDrawing = false;
    isRevealed = false;
    lastPt = null;
    cardWrapEl.classList.remove("has-started", "is-revealed");
    if (stageEl) stageEl.classList.remove("is-revealed");
    paintBlueFoil();
  }

  paintBlueFoil();
  cardEl.style.visibility = "visible";

  window.addEventListener("resize", () => {
    if (!cardWrapEl.classList.contains("has-started") && !isRevealed) {
      paintBlueFoil();
    }
  });

  function clientToLocal(e) {
    const rect = canvasEl.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvasW / rect.width),
      y: (e.clientY - rect.top) * (canvasH / rect.height)
    };
  }

  function spawnFleck(x, y) {
    const now = performance.now();
    if (now - lastFleckAt < 48) return;
    lastFleckAt = now;
    const fleck = document.createElement("span");
    fleck.className = "scratch-fleck";
    fleck.style.left = `${(x / canvasW) * 100}%`;
    fleck.style.top = `${(y / canvasH) * 100}%`;
    fleck.style.setProperty("--dx", `${Math.round((Math.random() - 0.5) * 24)}px`);
    fleck.style.setProperty("--dy", `${Math.round(10 + Math.random() * 18)}px`);
    cardWrapEl.appendChild(fleck);
    setTimeout(() => fleck.remove(), 500);
  }

  function stampAt(x, y, radius) {
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    const g = ctx.createRadialGradient(x, y, radius * 0.45, x, y, radius);
    g.addColorStop(0, "rgba(0, 0, 0, 1)");
    g.addColorStop(0.76, "rgba(0, 0, 0, 0.94)");
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const hitR = radius * 0.86;
    const minGx = Math.max(0, Math.floor(((x - hitR) / canvasW) * GRID_W));
    const maxGx = Math.min(GRID_W - 1, Math.floor(((x + hitR) / canvasW) * GRID_W));
    const minGy = Math.max(0, Math.floor(((y - hitR) / canvasH) * GRID_H));
    const maxGy = Math.min(GRID_H - 1, Math.floor(((y + hitR) / canvasH) * GRID_H));

    for (let gy = minGy; gy <= maxGy; gy++) {
      const cy = ((gy + 0.5) / GRID_H) * canvasH;
      const dy = cy - y;
      for (let gx = minGx; gx <= maxGx; gx++) {
        const idx = gy * GRID_W + gx;
        if (coverage[idx]) continue;
        const cx = ((gx + 0.5) / GRID_W) * canvasW;
        const dx = cx - x;
        if (dx * dx + dy * dy <= hitR * hitR) {
          coverage[idx] = 1;
          clearedCount++;
        }
      }
    }
  }

  function scratchSegment(p0, p1) {
    if (isRevealed) return;
    if (!cardWrapEl.classList.contains("has-started")) {
      cardWrapEl.classList.add("has-started");
    }

    const radius = Math.max(24, canvasW * 0.095);
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const dist = Math.hypot(dx, dy);
    const step = Math.max(4, radius * 0.28);
    const steps = Math.max(1, Math.ceil(dist / step));

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const sx = p0.x + dx * t;
      const sy = p0.y + dy * t;
      if (sx >= -radius && sx <= canvasW + radius && sy >= -radius && sy <= canvasH + radius) {
        stampAt(sx, sy, radius);
      }
    }

    if (p1.x >= 0 && p1.x <= canvasW && p1.y >= 0 && p1.y <= canvasH) {
      spawnFleck(p1.x, p1.y);
    }

    if (clearedCount / (GRID_W * GRID_H) >= 0.55) {
      triggerReveal();
    }
  }

  function triggerReveal() {
    if (isRevealed) return;
    isRevealed = true;
    isDrawing = false;
    cardWrapEl.classList.add("is-revealed");
    if (stageEl) stageEl.classList.add("is-revealed");
    if (typeof navigator.vibrate === "function") {
      try { navigator.vibrate(14); } catch (_) {}
    }
  }

  const hitTarget = stageEl || canvasEl;
  hitTarget.addEventListener("pointerdown", (e) => {
    if (e.target === resetBtn || isRevealed) return;
    isDrawing = true;
    try { hitTarget.setPointerCapture(e.pointerId); } catch (_) {}
    const pt = clientToLocal(e);
    lastPt = pt;
    scratchSegment(pt, pt);
  });

  hitTarget.addEventListener("pointermove", (e) => {
    if (!isDrawing || isRevealed) return;
    const pt = clientToLocal(e);
    if (lastPt) {
      scratchSegment(lastPt, pt);
    }
    lastPt = pt;
  });

  const endStroke = () => {
    isDrawing = false;
    lastPt = null;
  };
  hitTarget.addEventListener("pointerup", endStroke);
  hitTarget.addEventListener("pointercancel", endStroke);

  if (resetBtn) {
    resetBtn.addEventListener("click", resetScratchLayer);
  }
})();
