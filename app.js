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
    // 1) Damage: crossed halberd/spear & hammer
    const damageSvg = `
      <svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d="M5.1 3.4L4.2 6.8l2.2 1.2-.5-2.1 11.9 14.3 1.4-1.2L6.7 4.4l2.1.4-3.7-1.4z"/>
        <path d="M18.1 3.6l2.8 2.8-.9 1-1.3-.9-1.9 1.9 1 .9-1.1 1.1-1.1-1-8.9 9.9-1.4-1.3 8.9-9.9-1-1.1 1.1-1.1.9 1 1.9-1.9-.9-1.3 1-1.1z"/>
      </svg>`;

    // 2) Defense: heraldic shield with vertical dark/light stripes
    const defenseSvg = `
      <svg class="stat-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.2 4.2h15.6v7.1c0 5-3.4 8.5-7.8 9.9-4.4-1.4-7.8-4.9-7.8-9.9V4.2z"
              fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M6.4 6.2h2.2v10.2c-.9-.9-1.7-2.2-2.2-3.9V6.2zm3.7 0h2.1v12.4c-.7-.3-1.4-.7-2.1-1.3V6.2zm3.6 0h3.9v5.2c0 2.7-1.5 5-3.9 6.3V6.2z"
              fill="currentColor" opacity="0.92"/>
      </svg>`;

    // 3) Dominance: angled pennant flag with stripes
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
     2. Exact Special Card Frame SVG (Ironclad vs Woodwalker)
     ------------------------------------------------------------------------ */
  function buildIroncladFrameSvg() {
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

        <!-- Clean crisp card outer perimeter border aligned with 4.4cqw circular radius -->
        <rect x="0.8" y="0.8" width="348.4" height="488.4" rx="15.2" ry="15.2" fill="none" stroke="#141920" stroke-width="2.4"/>

        <!-- Middle-right solo-icon shoulder tabs (behind lower effect box) -->
        <g>
          <polygon points="231,316 254,300 277,316 277,358 231,358" fill="url(#icTab)" stroke="#212831" stroke-width="1.6"/>
          <polygon points="235,317.5 254,304.5 273,317.5 273,354 235,354" fill="none" stroke="#edf1ef" stroke-width="0.8" opacity="0.75"/>
          <polygon points="242,342 254,317 266,342" fill="#232a32"/>
          <polygon points="249.5,337 254,327.5 258.5,337" fill="none" stroke="#dde3e0" stroke-width="0.9"/>

          <polygon points="282,316 305,300 328,316 328,358 282,358" fill="url(#icTab)" stroke="#212831" stroke-width="1.6"/>
          <polygon points="286,317.5 305,304.5 324,317.5 324,354 286,354" fill="none" stroke="#edf1ef" stroke-width="0.8" opacity="0.75"/>
          <polygon points="293,342 305,317 317,342" fill="#8b3730"/>
          <circle cx="305" cy="334" r="3.4" fill="none" stroke="#f0e8e4" stroke-width="0.9"/>
        </g>

        <!-- Lower Effect Box (chamfered top corners, flush bottom) -->
        <g>
          <!-- Outer stepped shoulder spurs matching official Ironclad frame -->
          <polygon points="12,374 16,370 16,490 12,490" fill="#232b34"/>
          <polygon points="338,374 334,370 334,490 338,490" fill="#232b34"/>
          <polygon points="16,370 34,352 316,352 334,370 334,490 16,490"
                   fill="url(#icBox)" stroke="#202831" stroke-width="2.1" stroke-linejoin="miter"/>
          <polygon points="19.5,371.5 35.5,355.5 314.5,355.5 330.5,371.5 330.5,487.5 19.5,487.5"
                   fill="none" stroke="#f4f8f7" stroke-width="1.1"/>
          <polygon points="22.5,373 37,358.5 313,358.5 327.5,373 327.5,485 22.5,485"
                   fill="none" stroke="#4f5b67" stroke-width="0.9"/>

          <!-- Centered Special Card Diamond Crest (NOT Star Base crest) -->
          <polygon points="175,337 190,352 175,367 160,352" fill="#d3dad7" stroke="#202831" stroke-width="1.8"/>
          <polygon points="175,341.2 185.8,352 175,362.8 164.2,352" fill="#3a2f29" stroke="#f1f5f4" stroke-width="0.9"/>
        </g>

        <!-- Top Title Banner (extends cleanly right edge under the combat pennant) -->
        <g>
          <polygon points="17,36 33,20 348.5,20 348.5,52 33,52"
                   fill="url(#icBanner)" stroke="#1d242c" stroke-width="2" stroke-linejoin="miter"/>
          <polygon points="21,36 34.5,22.8 346,22.8 346,49.2 34.5,49.2"
                   fill="none" stroke="#f3f5f1" stroke-width="1"/>
          <polygon points="24.5,36 36,25 344,25 344,47 36,47"
                   fill="none" stroke="#515c67" stroke-width="0.8"/>
          <!-- Small left chevron ornament -->
          <polygon points="24.5,36 29.5,31.5 34.5,36 29.5,40.5" fill="#252d36"/>
        </g>

        <!-- Top-Right Vertical Combat Pennant + Metallic Fringe -->
        <g>
          <!-- Fine metallic fringe lines beneath pennant bottom V -->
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
          <!-- Top mounting bar clasp -->
          <rect x="269" y="12.5" width="66" height="4.5" rx="1.2" fill="#2c333d" stroke="#11151b" stroke-width="1"/>
        </g>
      </svg>`;
  }

  function buildWoodwalkerFrameSvg() {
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

        <!-- Clean card perimeter frame aligned with 4.4cqw circular radius -->
        <rect x="0.8" y="0.8" width="348.4" height="488.4" rx="15.2" ry="15.2" fill="none" stroke="#2c1d13" stroke-width="2.4"/>

        <!-- Middle-left solo-icon shoulder tabs (curved woodwalker shield tabs) -->
        <g>
          <path d="M21,310 Q44,300 67,310 L67,358 L21,358 Z" fill="url(#wwTab)" stroke="#4c3525" stroke-width="1.6"/>
          <path d="M24,312.5 Q44,304 64,312.5 L64,354 L24,354 Z" fill="none" stroke="#f1e4cf" stroke-width="0.8" opacity="0.7"/>
          <polygon points="34,324 54,324 44,347" fill="#6b2c25"/>
          <polygon points="40,329.5 48,329.5 44,338.5" fill="none" stroke="#f0e4d6" stroke-width="0.9"/>

          <path d="M72,310 Q95,300 118,310 L118,358 L72,358 Z" fill="url(#wwTab)" stroke="#4c3525" stroke-width="1.6"/>
          <path d="M75,312.5 Q95,304 115,312.5 L115,354 L75,354 Z" fill="none" stroke="#f1e4cf" stroke-width="0.8" opacity="0.7"/>
          <polygon points="85,324 105,324 95,347" fill="#6b2c25"/>
          <polygon points="91,329.5 99,329.5 95,338.5" fill="none" stroke="#f0e4d6" stroke-width="0.9"/>
        </g>

        <!-- Lower Effect Box with upward organic corner horns & Special Card peak -->
        <g>
          <path d="M16,351 L26,356 L324,356 L334,351 L334,490 L16,490 Z"
                fill="url(#wwBox)" stroke="#4b3323" stroke-width="2.1" stroke-linejoin="round"/>
          <path d="M19.5,356 L27.5,359.5 L322.5,359.5 L330.5,356 L330.5,487.5 L19.5,487.5 Z"
                fill="none" stroke="#f7ebd8" stroke-width="1"/>
          <path d="M22.5,361 L327.5,361 L327.5,485 L22.5,485 Z"
                fill="none" stroke="#7d5d44" stroke-width="0.85"/>

          <!-- Centered Woodwalker Special Card Peaked Diamond Crest -->
          <polygon points="175,341 188,356 175,366 162,356" fill="#d9c3a3" stroke="#4b3323" stroke-width="1.7"/>
          <polygon points="175,346 181.5,354.5 175,361 168.5,354.5" fill="#523929" stroke="#f6ead5" stroke-width="0.8"/>
        </g>

        <!-- Top Title Banner (extends cleanly from left edge to right spearhead tip) -->
        <g>
          <polygon points="1.5,20 317,20 333,36 317,52 1.5,52"
                   fill="url(#wwBanner)" stroke="#4a3323" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="4,22.8 315.5,22.8 329,36 315.5,49.2 4,49.2"
                   fill="none" stroke="#f6ead6" stroke-width="1"/>
          <polygon points="6,25 314,25 325.5,36 314,47 6,47"
                   fill="none" stroke="#856549" stroke-width="0.8"/>
          <!-- Right spearhead diamond ornament -->
          <polygon points="315.5,36 320.5,31.5 325.5,36 320.5,40.5" fill="#4f3728"/>
        </g>

        <!-- Top-Left Vertical Bark Combat Pennant (tapered organic swallowtail) -->
        <g>
          <path d="M17,13 L79,13 L79,151 L55,156 L45,194 L35,163 L24,173 L17,154 Z"
                fill="url(#wwPennant)" stroke="#2e1d14" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Subtle vertical bark grain lines -->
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
     3. Mount Complete Card DOM Inside #ironwood-card
     ------------------------------------------------------------------------ */
  const { damageSvg, defenseSvg, dominanceSvg } = statIconsMarkup();
  const stats = prize.stats || { damage: "–", defense: "–", dominance: "–" };

  let themeSlotHtml = "";
  if (prize.themeSlot) {
    const val = (prize.themeSlot.value || "").trim();
    themeSlotHtml = `
      <div class="effect-theme-slot">
        <span class="theme-label">${prize.themeSlot.label}:</span>
        ${val ? `<span class="theme-value">${val}</span>` : `<span class="theme-blank" aria-label="Theme blank space"></span>`}
      </div>`;
  }

  const effectsHtml = (prize.effects || []).map((eff) => {
    const cls = eff.placeholder ? "effect-text is-placeholder" : "effect-text";
    return `<p class="effect-line"><span class="effect-keyword">${eff.keyword}</span><span class="${cls}">${eff.text}</span></p>`;
  }).join("");

  cardEl.dataset.faction = faction;
  cardEl.innerHTML = `
    <img class="card-art" src="${prize.art}" alt="${prize.title}" draggable="false">
    ${faction === "ironclad" ? buildIroncladFrameSvg() : buildWoodwalkerFrameSvg()}
    <div class="card-title-box">
      <h1 class="card-title-text">${prize.title}</h1>
    </div>
    <div class="card-stats-col" aria-label="Combat values">
      <div class="stat-row">${damageSvg}<span class="stat-val">${stats.damage}</span></div>
      <div class="stat-row">${defenseSvg}<span class="stat-val">${stats.defense}</span></div>
      <div class="stat-row">${dominanceSvg}<span class="stat-val">${stats.dominance}</span></div>
    </div>
    <div class="card-effects-box">
      ${themeSlotHtml}
      <div class="effect-list">${effectsHtml}</div>
    </div>
    <span class="card-serial">${prize.code || ""}</span>
  `;

  /* ------------------------------------------------------------------------
     4. Deep Vibrant Blue Foil Scratch-Off Layer + Pointer Brush Physics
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

    // Deep vibrant cobalt/sapphire foil gradient
    const bg = ctx.createLinearGradient(0, 0, canvasW, canvasH);
    bg.addColorStop(0, "#1d5bf7");
    bg.addColorStop(0.38, "#0f3ec9");
    bg.addColorStop(0.75, "#092ca1");
    bg.addColorStop(1, "#061e78");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Subtle radial bloom in center
    const bloom = ctx.createRadialGradient(
      canvasW * 0.5, canvasH * 0.42, canvasW * 0.05,
      canvasW * 0.5, canvasH * 0.45, canvasW * 0.72
    );
    bloom.addColorStop(0, "rgba(86, 152, 255, 0.34)");
    bloom.addColorStop(1, "rgba(4, 18, 72, 0.25)");
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, canvasW, canvasH);

    // Fine diagonal satin brushed sheen streaks (deterministic pattern, zero CORS)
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

    // Subtle metallic speckle shimmer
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

    // Refined beveled inner hairline frame on the scratch foil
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

  // Paint opaque foil synchronously BEFORE unhiding card contents (zero flash)
  paintBlueFoil();
  cardEl.style.visibility = "visible";

  // Repaint on viewport orientation change only before scratching begins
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

    // Mark coverage cells within 86% brush radius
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

  // Bind on stage so drags starting slightly outside the card flow smoothly across it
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
