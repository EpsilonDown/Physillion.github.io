/* RARITY TIERS - edit points / names / colors / thresholds here.
   Rarity comes from Wikipedia popularity: average monthly page views of the English article (last 12 months).
   A page gets the first tier (from the top) whose minViews it reaches. The less popular, the rarer. */
window.PHYSILLION_TIERS = {
  U: { code: "U", name: "Unique",    ko: "유니크", points: 100,  minViews: 150000, color: "#aab8d6" },
  R: { code: "R", name: "Rare",      ko: "희귀",   points: 200,  minViews: 50000,  color: "#4fc3f7" },
  L: { code: "L", name: "Legendary", ko: "전설",   points: 400,  minViews: 15000,  color: "#ffb547" },
  F: { code: "F", name: "Fabled",    ko: "설화",   points: 800,  minViews: 4000,   color: "#d779ff" },
  M: { code: "M", name: "Mythic",    ko: "신화",   points: 1000, minViews: 1000,   color: "#ff5470" },
  O: { code: "O", name: "One in a Physillion", ko: "1몰 분의 일", points: 2000, minViews: 0, color: "#ffffff" }
};
