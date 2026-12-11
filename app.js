(function () {
  "use strict";

  const STORAGE_KEY = "vanshi_claw_state_v1";

  function loadState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (_) {
      return {};
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function markUnlocked(id) {
    const state = loadState();
    state.unlocked = state.unlocked || {};
    if (!state.unlocked[id]) {
      state.unlocked[id] = new Date().toISOString();
    }
    saveState(state);
  }

  function toggleRedeemed(id) {
    const state = loadState();
    state.redeemed = state.redeemed || {};
    state.redeemed[id] = !state.redeemed[id];
    saveState(state);
    return Boolean(state.redeemed[id]);
  }

  function burstSparkles(originEl) {
    const layer = document.createElement("div");
    layer.className = "sparkles";
    document.body.appendChild(layer);

    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ["#e7c06f", "#fff4d6", "#d95d52", "#ffffff", "#f0a95d"];

    for (let i = 0; i < 30; i++) {
      const s = document.createElement("span");
      s.className = "spark";
      const angle = (Math.PI * 2 * i) / 30 + (Math.random() - 0.5) * 0.25;
      const dist = 70 + Math.random() * 140;
      s.style.left = `${cx}px`;
      s.style.top = `${cy}px`;
      s.style.background = colors[i % colors.length];
      s.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      s.style.setProperty("--dy", `${Math.sin(angle) * dist - 25}px`);
      layer.appendChild(s);
    }
    setTimeout(() => layer.remove(), 1100);
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderVault(root) {
    document.body.setAttribute("data-theme", "vault");
    const prizes = window.VANSHI_PRIZES || {};
    const ids = Object.keys(prizes);
    const state = loadState();
    const unlockedMap = state.unlocked || {};
    const redeemedMap = state.redeemed || {};
    const unlockedCount = ids.filter((id) => Boolean(unlockedMap[id])).length;

    const stage = el("main", "stage");
    stage.appendChild(el("div", "marquee", "VANSHI'S CLAW MACHINE"));

    const card = el("section", "card");
    const frame = el("div", "inner-frame");

    const badgeRow = el("div", "badge-row");
    badgeRow.appendChild(el("span", "pill", "Prize Vault"));
    badgeRow.appendChild(el("span", "capsule-num", `${unlockedCount} / ${ids.length} Unlocked`));
    frame.appendChild(badgeRow);

    frame.appendChild(el("div", "eyebrow", "CAPSULE COLLECTION"));
    frame.appendChild(el("h1", "title", "Your Mystery Prizes"));
    frame.appendChild(
      el(
        "p",
        "subtitle",
        "Scan the QR coin on each 3D-printed charm you win to reveal the date or gift waiting inside. Unopened capsules stay secret."
      )
    );

    const stats = el("div", "vault-stats");
    stats.appendChild(el("span", "", `Unlocked: ${unlockedCount} of ${ids.length}`));
    const redeemedCount = ids.filter((id) => Boolean(redeemedMap[id])).length;
    stats.appendChild(el("span", "", `Redeemed: ${redeemedCount}`));
    frame.appendChild(stats);

    const grid = el("div", "vault-grid");
    ids.forEach((id) => {
      const item = prizes[id];
      const isUnlocked = Boolean(unlockedMap[id]);
      const isRedeemed = Boolean(redeemedMap[id]);

      if (isUnlocked) {
        const slot = el("a", "vault-slot unlocked");
        slot.href = `./${id}/`;
        const top = el("div", "slot-top");
        top.appendChild(el("span", "", `CAPSULE #${id}`));
        top.appendChild(el("span", "", isRedeemed ? "REDEEMED" : "OPEN"));
        slot.appendChild(top);
        slot.appendChild(el("div", "slot-title", item.title));
        slot.appendChild(el("div", "slot-status", item.badge));
        grid.appendChild(slot);
      } else {
        const slot = el("div", "vault-slot locked");
        const top = el("div", "slot-top");
        top.appendChild(el("span", "", `CAPSULE #${id}`));
        top.appendChild(el("span", "", "LOCKED"));
        slot.appendChild(top);
        slot.appendChild(el("div", "slot-title", "???"));
        slot.appendChild(el("div", "slot-status", "Win & scan to reveal"));
        grid.appendChild(slot);
      }
    });

    frame.appendChild(grid);
    card.appendChild(frame);
    stage.appendChild(card);
    stage.appendChild(el("div", "footer-tag", "MADE FOR VANSHI"));

    root.innerHTML = "";
    root.appendChild(stage);
  }

  function renderPrizePage(root, id) {
    const prizes = window.VANSHI_PRIZES || {};
    const prize = prizes[id];
    if (!prize) {
      renderVault(root);
      return;
    }

    document.body.setAttribute("data-theme", prize.theme);
    const state = loadState();
    const alreadyUnlocked = Boolean(state.unlocked && state.unlocked[id]);
    let showingDetails = alreadyUnlocked;

    const stage = el("main", "stage");
    stage.appendChild(el("div", "marquee", prize.eyebrow));

    const card = el("section", "card");
    const frame = el("div", "inner-frame");

    function drawCard() {
      frame.innerHTML = "";

      const badgeRow = el("div", "badge-row");
      badgeRow.appendChild(el("span", "pill", prize.badge));
      badgeRow.appendChild(el("span", "capsule-num", `Capsule #${prize.id}`));
      frame.appendChild(badgeRow);

      if (!showingDetails) {
        const sealStage = el("div", "seal-stage");
        sealStage.appendChild(el("div", "eyebrow", "CAPSULE WON"));
        sealStage.appendChild(el("h1", "title", "You Caught a Prize"));
        sealStage.appendChild(
          el("p", "subtitle", "Everything is already planned for you. Tap below to reveal what's inside.")
        );

        const sealBtn = el("button", "seal-button", prize.sealMonogram || "V");
        sealBtn.type = "button";
        sealBtn.setAttribute("aria-label", prize.revealPrompt);

        const openBtn = el("button", "btn-primary", prize.revealPrompt);
        openBtn.type = "button";

        const triggerReveal = () => {
          markUnlocked(id);
          burstSparkles(sealBtn);
          showingDetails = true;
          drawCard();
        };
        sealBtn.addEventListener("click", triggerReveal);
        openBtn.addEventListener("click", triggerReveal);

        sealStage.appendChild(sealBtn);
        sealStage.appendChild(openBtn);
        frame.appendChild(sealStage);
      } else {
        frame.appendChild(el("div", "eyebrow", "ALL PLANNED FOR YOU"));
        frame.appendChild(el("h1", "title", prize.title));
        frame.appendChild(el("p", "subtitle", prize.subtitle));
        frame.appendChild(el("div", "divider"));

        const list = el("div", "plan-list");
        (prize.plan || []).forEach((row) => {
          const item = el("div", "plan-item");
          item.appendChild(el("div", "plan-label", row.label));
          item.appendChild(el("div", "plan-value", row.value));
          list.appendChild(item);
        });
        frame.appendChild(list);

        if (prize.note) {
          frame.appendChild(el("div", "note-box", prize.note));
        }

        const actions = el("div", "actions");
        const curState = loadState();
        const isRedeemed = Boolean(curState.redeemed && curState.redeemed[id]);

        const redeemBtn = el(
          "button",
          isRedeemed ? "btn-secondary redeemed" : "btn-secondary",
          isRedeemed ? "Redeemed ✓" : "Mark Redeemed"
        );
        redeemBtn.type = "button";
        redeemBtn.addEventListener("click", () => {
          const nowRedeemed = toggleRedeemed(id);
          redeemBtn.textContent = nowRedeemed ? "Redeemed ✓" : "Mark Redeemed";
          redeemBtn.className = nowRedeemed ? "btn-secondary redeemed" : "btn-secondary";
          if (nowRedeemed) burstSparkles(redeemBtn);
        });

        const vaultLink = el("a", "btn-secondary", "Prize Vault →");
        vaultLink.href = "../";

        actions.appendChild(redeemBtn);
        actions.appendChild(vaultLink);
        frame.appendChild(actions);
      }
    }

    drawCard();
    card.appendChild(frame);
    stage.appendChild(card);
    stage.appendChild(el("div", "footer-tag", "VANSHI'S CLAW MACHINE"));

    root.innerHTML = "";
    root.appendChild(stage);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const root = document.getElementById("app");
    if (!root) return;
    if (window.PRIZE_ID) {
      renderPrizePage(root, String(window.PRIZE_ID));
    } else {
      renderVault(root);
    }
  });
})();
