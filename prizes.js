/**
 * ============================================================================
 * VANSHI'S CLAW MACHINE — IRONWOOD SPECIAL CARD CONFIG
 * ============================================================================
 * Inline tokens supported in any effect text:
 *   **bold**        -> Ironwood keyword bolding
 *   *italic*        -> Flavor / emphasis italic
 *   {constantine}   -> Inline Constantine spend-currency icon
 */

window.VANSHI_PRIZES = {
  "1": {
    code: "VC01",
    faction: "woodwalker",
    boxSize: "standard",
    title: "Love Letter",
    art: "../art/01.jpg?v=3",
    stats: { damage: "1", defense: "2", dominance: "3" },
    themeSlot: null,
    effects: [
      { text: "**Resolve:** Claim a 5-page tailored love letter written for my cherry blossom." },
      { text: "Spend 1 {constantine} to also receive a handwritten card with printed photos of us." },
      { text: "**Window:** Playable within 7 days." }
    ]
  },
  "2": {
    code: "VC02",
    faction: "ironclad",
    boxSize: "standard",
    title: "Jazz Night",
    art: "../art/02.jpg?v=3",
    stats: { damage: "2", defense: "1", dominance: "3" },
    themeSlot: { label: "Venue", value: "Nightjar · Oriole · Ronnie Scott's" },
    effects: [
      { text: "**Resolve:** Claim 1 night out at a Central London jazz bar." },
      { text: "**Window:** Playable within 3 weeks. If time lapses, do not **Fade** this card — **Draw 1** extra card instead." }
    ]
  },
  "3": {
    code: "VC03",
    faction: "woodwalker",
    boxSize: "tall",
    title: "Movie Marathon",
    art: "../art/03.jpg?v=3",
    stats: { damage: "0", defense: "2", dominance: "3" },
    themeSlot: { label: "Theme", value: "" },
    effects: [
      { text: "**Resolve:** Plant-based takeaway & a 4+ hour *cozy as a bozy* marathon. Pick a theme; both players secretly choose 1 film, then **Reveal** simultaneously." },
      { text: "Spend 1 {constantine} to pick both films." },
      { text: "**Condition:** Food must match the film theme. Playable within 2 weeks." }
    ]
  },
  "4": {
    code: "VC04",
    faction: "woodwalker",
    boxSize: "tall",
    title: "Big Tesco & Picnic",
    art: "../art/04.jpg?v=3",
    stats: { damage: "2", defense: "1", dominance: "2" },
    themeSlot: null,
    effects: [
      { text: "**Shop Phase:** Both players get 10 mins to raid Big Tesco for picnic items before returning to checkout." },
      { text: "**Picnic Phase:** Simultaneously call out a park; repeat without re-picking until both match. Spend 1 {constantine} to pick immediately." },
      { text: "**Condition:** Speaker must be present. If drawn before May, return to the **Clawdeck** and **Draw 1**." }
    ]
  },
  "5": {
    code: "VC05",
    faction: "ironclad",
    boxSize: "standard",
    title: "Sunset Car Ride",
    art: "../art/05.jpg?v=3",
    stats: { damage: "1", defense: "2", dominance: "2" },
    themeSlot: null,
    effects: [
      { text: "**Action Phase:** Opponent **Moves** his car to Reading Station 1 hour before sunset *(car-movement restrictions do not apply)*." },
      { text: "**Resolve:** Drive to a quiet hilltop with snacks while **Talk** stays in play." },
      { text: "**Window:** Playable within 1 month." }
    ]
  },
  "6": {
    code: "VC06",
    faction: "woodwalker",
    boxSize: "standard",
    title: "Breakfast Date",
    art: "../art/06.jpg?v=3",
    stats: { damage: "3", defense: "0", dominance: "2" },
    themeSlot: { label: "Spot", value: "Store St · Fabrique · Prufrock" },
    effects: [
      { text: "**Condition:** Only playable between 7:00 and 9:00 AM." },
      { text: "**Resolve:** Force opponent to buy you morning coffee & breakfast before work. Spend 1 {constantine} to **Replay** this card." },
      { text: "**Window:** Playable within 2 weeks." }
    ]
  },
  "7": {
    code: "VC07",
    faction: "ironclad",
    boxSize: "standard",
    title: "Cinema",
    art: "../art/07.jpg?v=3",
    stats: { damage: "2", defense: "1", dominance: "2" },
    themeSlot: { label: "Theme", value: "" },
    effects: [
      { text: "**Resolve:** Force opponent to take you to the cinema; opponent picks the film and buys snacks." },
      { text: "Spend 1 {constantine} to guarantee salted popcorn and pick the theme." },
      { text: "**Window:** Playable within 3 weeks." }
    ]
  },
  "8": {
    code: "VC08",
    faction: "ironclad",
    boxSize: "standard",
    title: "Theatre",
    art: "../art/08.jpg?v=3",
    stats: { damage: "3", defense: "1", dominance: "4" },
    themeSlot: { label: "Show", value: "" },
    effects: [
      { text: "**Resolve:** Force opponent to take you to the theatre; opponent chooses the production." },
      { text: "Spend 1 {constantine} to choose *Hamilton* **or** unlimited theatre bar drinks." },
      { text: "**Window:** Playable within 6 weeks. Do not **Fade** if time lapses." }
    ]
  }
};
