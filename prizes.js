/**
 * ============================================================================
 * VANSHI'S CLAW MACHINE — IRONWOOD SPECIAL CARD CONFIG
 * ============================================================================
 * Fill in each capsule's card text, combat stats, and optional Theme Slot
 * below whenever you're ready. The 3D-printed QR links (/v/1 .. /v/8) never
 * need to change.
 *
 * How to customize any card:
 *  - title     : Card name shown in the top banner.
 *  - faction   : "ironclad" (cool pewter & slate-iron frame) or
 *                "woodwalker" (warm parchment & dark bark frame).
 *  - stats     : Three Ironwood combat values:
 *                  damage    (crossed spear & hammer icon)
 *                  defense   (striped shield icon)
 *                  dominance (banner flag icon)
 *                Replace "–" with any number or short value (e.g. "2", "10").
 *  - themeSlot : Optional inset box inside the card effect area for movies,
 *                shows, or custom themes. Set value: "Your Film / Theme" to fill
 *                it in, or leave value: "" to display a clean blank line.
 *                Set themeSlot: null to hide the inset box.
 *  - effects   : Short essential lines in the lower box. Once filled in, set
 *                placeholder: false for crisp normal ink (or omit placeholder).
 */

window.VANSHI_PRIZES = {
  "1": {
    code: "VC01",
    faction: "woodwalker",
    title: "Love Letter",
    art: "../art/01.jpg?v=2",
    stats: { damage: "–", defense: "–", dominance: "–" },
    themeSlot: null,
    effects: [
      { keyword: "Gift:", text: "Add short details here.", placeholder: true },
      { keyword: "When:", text: "Fill in date or timing.", placeholder: true }
    ]
  },
  "2": {
    code: "VC02",
    faction: "ironclad",
    title: "Jazz Night",
    art: "../art/02.jpg?v=2",
    stats: { damage: "–", defense: "–", dominance: "–" },
    themeSlot: null,
    effects: [
      { keyword: "Venue:", text: "Add jazz club & table details.", placeholder: true },
      { keyword: "When:", text: "Fill in date & time.", placeholder: true }
    ]
  },
  "3": {
    code: "VC03",
    faction: "woodwalker",
    title: "Movie Marathon",
    art: "../art/03.jpg?v=2",
    stats: { damage: "–", defense: "–", dominance: "–" },
    themeSlot: { label: "Theme / Lineup", value: "" },
    effects: [
      { keyword: "Food:", text: "Add takeaway & snacks.", placeholder: true },
      { keyword: "When:", text: "Fill in evening.", placeholder: true }
    ]
  },
  "4": {
    code: "VC04",
    faction: "woodwalker",
    title: "Big Tesco & Picnic",
    art: "../art/04.jpg?v=2",
    stats: { damage: "–", defense: "–", dominance: "–" },
    themeSlot: null,
    effects: [
      { keyword: "Plan:", text: "Add shop & picnic spot.", placeholder: true },
      { keyword: "When:", text: "Fill in day & time.", placeholder: true }
    ]
  },
  "5": {
    code: "VC05",
    faction: "ironclad",
    title: "Sunset Car Ride",
    art: "../art/05.jpg?v=2",
    stats: { damage: "–", defense: "–", dominance: "–" },
    themeSlot: null,
    effects: [
      { keyword: "Route:", text: "Add scenic route & stop.", placeholder: true },
      { keyword: "When:", text: "Fill in golden hour time.", placeholder: true }
    ]
  },
  "6": {
    code: "VC06",
    faction: "woodwalker",
    title: "Breakfast Date",
    art: "../art/06.jpg?v=2",
    stats: { damage: "–", defense: "–", dominance: "–" },
    themeSlot: null,
    effects: [
      { keyword: "Spot:", text: "Add café & pastry plan.", placeholder: true },
      { keyword: "When:", text: "Fill in morning time.", placeholder: true }
    ]
  },
  "7": {
    code: "VC07",
    faction: "ironclad",
    title: "Cinema",
    art: "../art/07.jpg?v=2",
    stats: { damage: "–", defense: "–", dominance: "–" },
    themeSlot: { label: "Film / Theme", value: "" },
    effects: [
      { keyword: "Plan:", text: "Add seats & salted popcorn.", placeholder: true },
      { keyword: "When:", text: "Fill in date & showtime.", placeholder: true }
    ]
  },
  "8": {
    code: "VC08",
    faction: "ironclad",
    title: "Theatre",
    art: "../art/08.jpg?v=2",
    stats: { damage: "–", defense: "–", dominance: "–" },
    themeSlot: { label: "Show / Theme", value: "" },
    effects: [
      { keyword: "Plan:", text: "Add venue & seats.", placeholder: true },
      { keyword: "When:", text: "Fill in date & curtain time.", placeholder: true }
    ]
  }
};
