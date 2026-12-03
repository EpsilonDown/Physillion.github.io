/* ---------- Settings (tweak freely) ---------- */
const CFG = {
  perRound: 7,                                  // questions per game
  seconds: 25,                                  // time per question
  steps: [0, 60, 150, 260, 390, 540, 710, 900]  // score needed to reach map stage 0..7
};
const STAGES = [ // [name, size, glyph]  -> placeholder map content
  ["Planck scale", "~10⁻³⁵ m", "∿"], ["Atomic", "~10⁻¹⁰ m", "⚛"], ["Subatomic", "~10⁻¹⁵ m", "✺"],
  ["Microscopic", "~10⁻⁶ m", "🦠"], ["Trees", "~10 m", "🌳"], ["Tower", "~500 m", "🗼"],
  ["Continental", "~10⁶ m", "🗺"], ["Exosphere", "~10⁷ m", "🛰"]
];

/* ---------- Helpers ---------- */
const $ = id => document.getElementById(id);
const norm = s => s.toLowerCase().replace(/[\s.,'’"\-_]/g, "");
const parse = s => { const [n, p, a = ""] = s.split("|");
  return { name: n.trim(), pts: +p || 10, keys: [n, ...a.split(",")].map(norm).filter(Boolean) }; };
function lev(a, b) {
  const d = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    let p = d[0]; d[0] = i;
    for (let j = 1; j <= b.length; j++) { const t = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; }
  }
  return d[b.length];
}
function match(q, input) {
  const x = norm(input); if (!x) return null;
  for (const a of q.a) for (const k of a.keys) {
    const tol = k.length > 10 ? 2 : k.length > 5 ? 1 : 0;
    if (x === k || (tol && Math.abs(x.length - k.length) <= tol && lev(x, k) <= tol)) return a;
  }
  return null;
}

/* ---------- Sound (generated, no files needed) ---------- */
let sound = true, ac;
try { sound = localStorage.pcSound !== "off"; } catch (e) {}
function beep(f, d = .12, type = "sine") {
  if (!sound) return;
  try {
    ac = ac || new AudioContext();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(.12, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d);
    o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + d);
  } catch (e) {}
}
const soundLabel = () => document.querySelectorAll(".snd").forEach(b => b.textContent = sound ? "🔊 Sound on" : "🔇 Sound off");
document.querySelectorAll(".snd").forEach(b => b.onclick = () => {
  sound = !sound; try { localStorage.pcSound = sound ? "on" : "off"; } catch (e) {}
  soundLabel(); beep(600);
});
soundLabel();

/* ---------- Map (zooming out) + ruler ---------- */
$("map").innerHTML = STAGES.map((s, i) =>
  `<div class="layer" style="z-index:${20 - i};background:radial-gradient(circle at 50% 45%,hsl(${240 - i * 28} 55% ${16 + i * 4}%),hsl(${240 - i * 28} 60% 5%))">
     <div><b>${s[2]}</b><h3>${i} · ${s[0]}</h3><span>${s[1]} · placeholder</span></div></div>`).join("");
const MAX = CFG.steps[CFG.steps.length - 1];
$("ruler").innerHTML = `<div class="rail"><i id="fill"></i>${CFG.steps.map((t, i) =>
  `<u style="left:${t / MAX * 100}%"><small>${i}</small></u>`).join("")}<em id="pin">0</em></div><p id="rl"></p>`;

let score = 0, stage = -1;
function setScore(s) {
  score = s;
  let st = 0; CFG.steps.forEach((t, i) => { if (s >= t) st = i; });
  const pct = Math.min(s / MAX, 1) * 100;
  $("fill").style.width = pct + "%";
  $("pin").style.left = pct + "%"; $("pin").textContent = s;
  $("score").textContent = s;
  if (st !== stage) {
    if (stage >= 0) beep(660 + st * 60, .3);
    stage = st;
    [...$("map").children].forEach((l, i) => {       // zoom out: older scenes shrink, next scene shrinks into view
      const d = Math.max(-2, Math.min(i - st, 2));
      l.style.transform = `scale(${Math.pow(7, d)})`;
      l.style.opacity = i < st ? 0 : 1;
    });
    $("rl").textContent = `Stage ${st} · ${STAGES[st][0]} · ${STAGES[st][1]}`;
  }
}

/* ---------- Game flow ---------- */
let round = [], qi = 0, found = [], end = 0, timer, live = false;
const show = s => document.body.dataset.s = s;

function start() {
  round = [...PHYSCILLION_QUESTIONS].sort(() => Math.random() - .5).slice(0, CFG.perRound)
    .map(q => ({ q: q.q, a: q.a.map(parse) }));
  qi = 0; stage = -1; setScore(0); show("game"); ask();
}
function ask() {
  found = []; live = true;
  $("qn").textContent = `Q ${qi + 1}/${round.length}`;
  $("prompt").textContent = round[qi].q;
  $("chips").innerHTML = ""; $("next").textContent = "Done ✓";
  const i = $("ans"); i.disabled = false; i.value = ""; i.focus();
  end = Date.now() + CFG.seconds * 1000;
  clearInterval(timer); timer = setInterval(tick, 200); tick();
}
function tick() {
  const l = Math.max(0, end - Date.now()), s = Math.ceil(l / 1000);
  $("timer").textContent = s + "s";
  $("tbar").style.width = l / CFG.seconds / 10 + "%";
  if (l > 0 && l < 5000 && tick.s !== s) { tick.s = s; beep(300, .05, "square"); }
  if (!l) finish();
}
function finish() {
  if (!live) return;
  live = false; clearInterval(timer);
  $("ans").disabled = true;
  round[qi].a.filter(a => !found.includes(a)).sort((x, y) => y.pts - x.pts).slice(0, 5)
    .forEach(a => $("chips").insertAdjacentHTML("beforeend", `<span class="miss">${a.name}</span>`));
  $("next").textContent = qi === round.length - 1 ? "See results →" : "Next →";
  $("next").focus();
}
function advance() {
  if (++qi >= round.length) {
    $("final").textContent = score;
    $("reach").textContent = `You grew to stage ${stage}: ${STAGES[stage][0]}`;
    show("end"); beep(880, .4); return;
  }
  ask();
}
$("ans").onkeydown = e => {
  if (e.key !== "Enter" || !live) return;
  const v = e.target.value; if (!v.trim()) return;
  e.target.value = "";
  const a = match(round[qi], v);
  if (!a || found.includes(a)) {
    e.target.classList.add("bad"); setTimeout(() => e.target.classList.remove("bad"), 350);
    return beep(160, .18, "sawtooth");
  }
  found.push(a);
  $("chips").insertAdjacentHTML("beforeend", `<span>${a.name} <b>+${a.pts}</b></span>`);
  beep(400 + a.pts * 6); setScore(score + a.pts);
};
$("next").onclick = () => live ? finish() : advance();
$("play").onclick = $("again").onclick = start;
$("info").onclick = () => $("modal").hidden = false;
$("close").onclick = () => $("modal").hidden = true;
