/* ---------- Settings (tweak freely) ---------- */
const CFG = {
  perRound: 7, seconds: 25,
  max: 5500,                                      // score range 0..max
  autoNextMs: 1000,                               // auto "Next" after a question ends
  gainMs: 1300,                                   // how long "+score tier" stays visible
  steps: [0, 350, 900, 1600, 2400, 3300, 4350, 5500] // score needed for map stage 0..7
};
const SIZES = [["~10⁻³⁵ m", "∿"], ["~10⁻¹⁰ m", "⚛"], ["~10⁻¹⁵ m", "✺"], ["~10⁻⁶ m", "🦠"],
               ["~10 m", "🌳"], ["~500 m", "🗼"], ["~10⁶ m", "🗺"], ["~10⁷ m", "🛰"]];
const $ = id => document.getElementById(id);
const TIERS = window.PHYSCILLION_TIERS || {};
let lang = "en", sound = true, ac, score = 0, stage = -1, round = [], qi = 0, found = [], end = 0, timer, live = false, adv, gt;
try { lang = localStorage.pcLang || "en"; sound = localStorage.pcSound !== "off"; } catch (e) {}
if (!I18N[lang]) lang = "en";
const seed = new URLSearchParams(location.search).get("seed") || new Date().toISOString().slice(0, 10); // UTC day
const t = k => I18N[lang][k];

/* ---------- Matching: answer counts if it CONTAINS a known phrase ---------- */
const clean = s => s.toLowerCase().replace(/['’]/g, "").replace(/[^\p{L}\p{N}=^+*\/²]+/gu, " ").trim();
const tierOf = p => {
  p = (p || "").trim(); const u = p.toUpperCase(); if (TIERS[u]) return TIERS[u];
  const n = +p; // legacy numeric points -> nearest tier
  return TIERS[n <= 25 ? "U" : n <= 45 ? "R" : n <= 65 ? "L" : n <= 85 ? "F" : "M"] ||
    { code: "?", name: "?", ko: "?", points: 100, color: "#aaa" };
};
const parse = s => { const [n, p, al = "", kn = "", ka = ""] = s.split("|");
  return { name: n.trim(), ko: kn.trim(), tier: tierOf(p),
    keys: [n, ...al.split(","), kn, ...ka.split(",")].map(clean).filter(Boolean) }; };
const dn = a => lang === "ko" && a.ko ? a.ko : a.name;
function lev(a, b) {
  const d = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i;
    for (let j = 1; j <= b.length; j++) { const x = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = x; } }
  return d[b.length];
}
function hit(x, k) { // returns match strength (key length) or 0
  const iw = x.split(" "), kw = k.split(" "), kc = kw.join(""), n = kw.length, tol = kc.length > 7 ? 2 : kc.length > 4 ? 1 : 0;
  for (let i = 0; i + n <= iw.length; i++) { const w = iw.slice(i, i + n).join(""); if (w === kc || (tol && lev(w, kc) <= tol)) return kc.length; }
  return (kc.length > 5 || /[=^]/.test(kc) || (/[가-힣]/.test(kc) && kc.length > 1)) && x.replace(/ /g, "").includes(kc) ? kc.length : 0;
}
function match(q, input) { // longest matching phrase wins
  const x = clean(input); if (!x) return null; let best = null, bs = 0;
  for (const a of q.a) for (const k of a.keys) { const s = hit(x, k); if (s > bs) { bs = s; best = a; } }
  return best;
}

/* ---------- Seeded random: same questions for everyone on the same day ---------- */
function rng(str) {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
  h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); let a = (h ^ h >>> 16) >>> 0;
  return () => { a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a);
    x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
}

/* ---------- Sound ---------- */
function beep(f, d = .12, type = "sine") {
  if (!sound) return;
  try { ac = ac || new AudioContext(); const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.12, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d);
    o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d); } catch (e) {}
}
const soundLabel = () => document.querySelectorAll(".snd").forEach(b => b.textContent = t(sound ? "soundOn" : "soundOff"));
document.querySelectorAll(".snd").forEach(b => b.onclick = () => {
  sound = !sound; try { localStorage.pcSound = sound ? "on" : "off"; } catch (e) {} soundLabel(); beep(600); });

/* ---------- Map (zooming out) ---------- */
$("map").innerHTML = SIZES.map((s, i) =>
  `<div class="layer" style="z-index:${20 - i};background:radial-gradient(circle at 50% 45%,hsl(${240 - i * 28} 55% ${16 + i * 4}%),hsl(${240 - i * 28} 60% 5%))">
     <div><b>${s[1]}</b><h3></h3><span></span></div></div>`).join("");

/* ---------- Ruler: score bar + logarithmic length-scale milestones (visual only) ---------- */
const sup = n => String(n).replace(/-/g, "⁻").replace(/\d/g, d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
let logRow = "";
for (let e = -35; e <= 20; e++) { const M = e % 5 === 0;
  logRow += `<u class="${M ? "M" : ""}" style="left:${(e + 35) / 55 * 100}%">${M ? `<small>10${sup(e)}</small>` : ""}</u>`; }
$("ruler").innerHTML =
  `<div class="rail"><i id="fill"></i>${CFG.steps.map((x, i) => `<u style="left:${x / CFG.max * 100}%"><small>${i}</small></u>`).join("")}<em id="pin">0</em><span class="mx">${CFG.max}</span></div>
   <div class="log">${logRow}</div><p id="cap"></p><p id="rl"></p>`;
const rl = () => $("rl").textContent = `${t("stage")} ${stage} · ${t("stages")[stage]} · ${SIZES[stage][0]}`;
function setScore(s) {
  score = s; let st = 0; CFG.steps.forEach((x, i) => { if (s >= x) st = i; });
  const p = s / CFG.max * 100;
  $("fill").style.width = p + "%"; $("pin").style.left = p + "%"; $("pin").textContent = s; $("score").textContent = s;
  if (st !== stage) {
    if (stage >= 0) beep(660 + st * 60, .3);
    stage = st;
    [...$("map").children].forEach((l, i) => { // zoom out: old scenes shrink, the next scene shrinks into view
      l.style.transform = `scale(${Math.pow(7, Math.max(-2, Math.min(i - st, 2)))})`; l.style.opacity = i < st ? 0 : 1; });
    rl();
  }
}

/* ---------- Language ---------- */
const tierList = () => Object.values(TIERS).sort((a, b) => a.points - b.points).map(x => `${lang === "ko" ? x.ko : x.name} ${x.points}`).join(" · ");
function applyLang() {
  document.documentElement.lang = lang; document.title = t("title");
  document.querySelectorAll("[data-i]").forEach(e => e.innerHTML = t(e.dataset.i).replace("{tiers}", tierList()));
  $("ans").placeholder = t("ph"); $("lang").value = lang; $("cap").textContent = t("scale");
  $("seed").textContent = `${t("seed")}: ${seed}`;
  [...$("map").children].forEach((l, i) => { l.querySelector("h3").textContent = `${i} · ${t("stages")[i]}`;
    l.querySelector("span").textContent = `${SIZES[i][0]} · ${t("place")}`; });
  soundLabel(); if (stage >= 0) rl();
}
$("lang").onchange = e => { lang = e.target.value; try { localStorage.pcLang = lang; } catch (x) {} applyLang(); };

/* ---------- Game flow ---------- */
const show = s => document.body.dataset.s = s;
function start() {
  const pool = [...(window.PHYSCILLION_QUESTIONS || [])].sort((a, b) => a.q < b.q ? -1 : 1);
  if (!pool.length) return alert("No questions found. Check question_list.js");
  const r = rng(seed);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  round = pool.slice(0, CFG.perRound).map(q => ({ q: q.q, ko: q.qKo, a: q.a.map(parse) }));
  qi = 0; stage = -1; setScore(0); show("game"); ask();
}
function ask() {
  found = []; live = true; clearTimeout(adv);
  const r = round[qi];
  $("qn").textContent = `${t("q")} ${qi + 1}/${round.length}`;
  $("prompt").textContent = lang === "ko" && r.ko ? r.ko : r.q;
  $("chips").innerHTML = ""; $("gain").innerHTML = ""; $("next").textContent = t("done");
  const i = $("ans"); i.disabled = false; i.value = ""; i.focus();
  end = Date.now() + CFG.seconds * 1000;
  clearInterval(timer); timer = setInterval(tick, 200); tick();
}
function tick() {
  const l = Math.max(0, end - Date.now()), s = Math.ceil(l / 1000);
  $("timer").textContent = s + "s"; $("tbar").style.width = l / CFG.seconds / 10 + "%";
  if (l > 0 && l < 5000 && tick.s !== s) { tick.s = s; beep(300, .05, "square"); }
  if (!l) finish();
}
function finish() {
  if (!live) return;
  live = false; clearInterval(timer); $("ans").disabled = true;
  round[qi].a.filter(a => !found.includes(a)).sort((x, y) => y.tier.points - x.tier.points).slice(0, 5)
    .forEach(a => $("chips").insertAdjacentHTML("beforeend", `<span class="miss">${dn(a)}</span>`));
  $("next").textContent = t(qi === round.length - 1 ? "results" : "next");
  clearTimeout(adv); adv = setTimeout(advance, CFG.autoNextMs); // second button fires by itself
}
function advance() {
  clearTimeout(adv);
  if (++qi >= round.length) {
    $("final").textContent = score;
    $("reach").textContent = t("reach").replace("{n}", stage).replace("{s}", t("stages")[stage]);
    show("end"); beep(880, .4); return;
  }
  ask();
}
function gain(a) { // shows added score + rarity tier
  const T = a.tier, g = $("gain");
  g.innerHTML = `<b>+${T.points}</b> <i>${T.code} · ${lang === "ko" ? T.ko : T.name}</i>`; g.style.color = T.color;
  g.classList.remove("pop"); void g.offsetWidth; g.classList.add("pop");
  clearTimeout(gt); gt = setTimeout(() => g.innerHTML = "", CFG.gainMs);
}
function submit() {
  if (!live) return;
  const el = $("ans"), v = el.value; if (!v.trim()) return; el.value = "";
  const a = match(round[qi], v);
  if (!a || found.includes(a)) { el.classList.add("bad"); setTimeout(() => el.classList.remove("bad"), 350); return beep(160, .18, "sawtooth"); }
  found.push(a); const T = a.tier, c = T.color;
  $("chips").insertAdjacentHTML("beforeend",
    `<span style="border-color:${c}99;background:${c}22">${dn(a)} <b style="color:${c}">+${T.points}</b> <i>${T.code}</i></span>`);
  gain(a); beep(380 + T.points / 3); setScore(Math.min(CFG.max, score + T.points));
}
$("ans").onkeydown = e => { if (e.key === "Enter") e.isComposing ? setTimeout(submit, 50) : submit(); }; // Korean IME safe
$("next").onclick = () => live ? finish() : advance();
$("play").onclick = $("again").onclick = start;
$("info").onclick = () => $("modal").hidden = false;
$("close").onclick = () => $("modal").hidden = true;

/* ---------- Init: load every file listed in question_list.js ---------- */
setScore(0); applyLang();
(function () {
  const f = window.PHYSCILLION_FILES || []; let n = f.length; const ok = () => $("play").disabled = false;
  if (!n) return ok();
  f.forEach(x => { const s = document.createElement("script"); s.src = "questions/" + x;
    s.onload = () => --n || ok();
    s.onerror = () => { console.warn("question_list.js: missing file questions/" + x); --n || ok(); }; document.head.appendChild(s); });
})();
