/**
 * ============================================================================
 * VANSHI'S CLAW MACHINE — PRIZE CONFIG
 * ============================================================================
 * Edit any title, itinerary field, or personal note below at any time and push
 * to GitHub Pages. The QR codes (/v/1 through /v/8) never need to change!
 *
 * To add Wave-2 prizes later (9..14), add new entries to PRIZES and duplicate
 * one of the numbered folders (e.g. web/9/index.html) with PRIZE_ID = '9'.
 */

window.VANSHI_PRIZES = {
  "1": {
    id: "1",
    theme: "love-letter",
    badge: "Keepsake Gift",
    eyebrow: "SEALED WITH A V",
    title: "A Handwritten Love Letter",
    subtitle: "Written properly on paper — just for you.",
    revealPrompt: "Break the Wax Seal",
    sealMonogram: "V",
    plan: [
      { label: "What You Won", value: "A proper handwritten letter — no shortcuts, no rushed text" },
      { label: "When You Get It", value: "Handed to you in person tonight with your favourite drink" },
      { label: "Bonus", value: "Pairs with a surprise keepsake envelope to keep forever" },
      { label: "Everything Sorted", value: "Just open it, read it slowly, and keep it somewhere safe" }
    ],
    note: "You always deserve things done thoughtfully and properly. (Edit this note in prizes.js anytime — or swap in the real letter envelope right when she wins this capsule!)"
  },
  "2": {
    id: "2",
    theme: "jazz-night",
    badge: "Planned Evening",
    eyebrow: "LIVE MUSIC & COCKTAILS",
    title: "Jazz Night Out",
    subtitle: "Dressed-up evening with live brass, warm lighting, and great drinks.",
    revealPrompt: "Open the Velvet Door",
    sealMonogram: "♪",
    plan: [
      { label: "The Plan", value: "Front-area table booked at a proper live jazz club" },
      { label: "Before / After", value: "Pre-show cocktail bar stop & late-evening dessert sorted" },
      { label: "Transport", value: "Getting there and home completely handled — zero stress" },
      { label: "Dress Vibe", value: "Elevated evening — dress up as much as you want" }
    ],
    note: "Pick a Friday or Saturday that feels good and consider the table, tickets, and route locked in for you."
  },
  "3": {
    id: "3",
    theme: "movie-marathon",
    badge: "Cozy Night In",
    eyebrow: "ZERO-EFFORT HIBERNATION",
    title: "Movie Marathon + Takeaway",
    subtitle: "Blankets ready, full snack spread, and zero decisions required.",
    revealPrompt: "Claim the Sofa",
    sealMonogram: "★",
    plan: [
      { label: "Lineup", value: "Curated 2–3 film marathon (your mood picks the genre)" },
      { label: "Dinner", value: "Your favourite takeaway ordered & timed right before film #1" },
      { label: "Snack Table", value: "Sweet + salty snacks, drinks, and cosy throws pre-stocked" },
      { label: "House Rules", value: "Phones away, zero chores, full sofa takeover" }
    ],
    note: "You don't lift a finger — everything from the takeaway order to the pillow fort is ready before you sit down."
  },
  "4": {
    id: "4",
    theme: "tesco-picnic",
    badge: "Planned Day Out",
    eyebrow: "AISLE BY AISLE FEAST",
    title: "Big Tesco Shop & Picnic",
    subtitle: "Elite snack trolley haul followed by a scenic picnic spot.",
    revealPrompt: "Unfold the Blanket",
    sealMonogram: "✦",
    plan: [
      { label: "Part 1 — Big Tesco", value: "Unrestricted snack, bakery, fruit & fancy drink trolley raid" },
      { label: "Part 2 — The Spot", value: "Pre-scouted scenic park / viewpoint with picnic blanket & cooler bag" },
      { label: "Kit Ready", value: "Blanket, plates, napkins, cutlery, and chilled drinks packed" },
      { label: "Weather Backup", value: "Indoor living-room floor picnic + fairy lights if it rains" }
    ],
    note: "Go straight for the good bakery croissants, dips, and seasonal fruit — the whole afternoon itinerary is handled."
  },
  "5": {
    id: "5",
    theme: "sunset-drive",
    badge: "Golden Hour",
    eyebrow: "SCENIC DRIVE",
    title: "Sunset Car Ride",
    subtitle: "Curated playlist, golden hour route, and a sweet stop along the way.",
    revealPrompt: "Start the Engine",
    sealMonogram: "◈",
    plan: [
      { label: "Departure", value: "Timed cleanly 45 mins before sunset so we catch peak light" },
      { label: "The Route", value: "Scenic coastal / hilltop lookout drive already mapped out" },
      { label: "Soundtrack", value: "Custom driving playlist queued + warm drinks in travel mugs" },
      { label: "Pit Stop", value: "Ice cream / drive-thru or scenic viewpoint pause at dusk" }
    ],
    note: "Passenger-princess rules apply in full: just hop in, pick the heated seat level, and enjoy the view."
  },
  "6": {
    id: "6",
    theme: "breakfast",
    badge: "Morning Treat",
    eyebrow: "BEFORE WORK",
    title: "Breakfast Date Before Work",
    subtitle: "Fresh pastries, proper coffee, and a calm morning start together.",
    revealPrompt: "Pour the Latte",
    sealMonogram: "V",
    plan: [
      { label: "Where", value: "A great local bakery / café chosen near your commute" },
      { label: "Timing", value: "Early enough so you're completely relaxed before work starts" },
      { label: "On the Menu", value: "Warm croissants, good coffee, and a proper sit-down breakfast" },
      { label: "Drop-Off", value: "Clean commute drop-off / walk sorted right after" }
    ],
    note: "Instead of rushing a weekday morning, this one is carved out just for good coffee and a peaceful start."
  },
  "7": {
    id: "7",
    theme: "cinema",
    badge: "Admit One",
    eyebrow: "SALTED POPCORN & BIG SCREEN",
    title: "Complimentary Cinema Trip",
    subtitle: "Good seats, big screen, and salted popcorn sorted.",
    revealPrompt: "Tear the Ticket",
    sealMonogram: "★",
    plan: [
      { label: "Seats", value: "Middle-row prime view seats booked for a film you want to see" },
      { label: "Snacks", value: "Large salted popcorn + drinks + cinema sweets included" },
      { label: "Before / After", value: "Optional pre-film snack or post-film walk sorted" },
      { label: "Valid For", value: "Any upcoming release — IMAX / recliner upgrade included" }
    ],
    note: "Tell me which film caught your eye (or let me pitch three options) and I'll lock in the best seats."
  },
  "8": {
    id: "8",
    theme: "theatre",
    badge: "Box Office",
    eyebrow: "WEST END / STAGE NIGHT",
    title: "Evening at the Theatre",
    subtitle: "Two stalls / dress-circle tickets for a proper show night.",
    revealPrompt: "Raise the Curtain",
    sealMonogram: "✦",
    plan: [
      { label: "The Show", value: "Musical, play, or comedy show picked and booked for us" },
      { label: "Dinner Plan", value: "Pre-theatre dinner reservation nearby so nothing is rushed" },
      { label: "Interval", value: "Interval drinks pre-ordered so there's no queue" },
      { label: "Dress Vibe", value: "Smart evening — full date night treatment" }
    ],
    note: "Everything from dinner timing to show tickets and home journey is planned out — just enjoy the curtain up."
  }
};
