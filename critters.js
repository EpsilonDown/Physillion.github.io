/* critters.js - background characters that occasionally slide in from the side and move around.
   Data lives in characters.js (who / how they move) and bubbles.js (what they say). */
const Critters = (() => {
  const CR = { gapMin: 3, gapMax: 4, firstMin: 1.5, firstMax: 3, maxAtOnce: 2, bubbleChance: .65 }; // seconds between visits; raise gaps for fewer visits
  const layer = document.createElement("div"); layer.id = "critters"; document.body.appendChild(layer);
  const live = [], lastText = {}, reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let stage = 1, timer = 0, raf = 0, prev = 0;
  const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
  const lerp = (a, b, k) => a + (b - a) * k, ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  const say = s => typeof s === "string" ? s : (s[typeof lang !== "undefined" ? lang : "en"] || s.en);

  function chooseText() { // a random line for the current stage (never the same one twice in a row)
    const list = (window.PHYSILLION_BUBBLES || {})[stage] || [];
    if (!list.length || Math.random() > CR.bubbleChance) return "";
    let i = Math.floor(Math.random() * list.length);
    if (list.length > 1 && i === lastText[stage]) i = (i + 1) % list.length;
    lastText[stage] = i; return say(list[i]);
  }
  const PATH = { // where the character is while it is on screen, u = 0..1
    static: (c, u) => ({ x: c.rest, y: c.y0 + Math.sin(u * 18) * 3 }),
    orbit: (c, u) => { const a = c.a0 + c.dir * u * 6.283 * c.revs; return { x: c.cx + c.rx * Math.cos(a), y: c.y0 + c.ry * Math.sin(a) }; }
  };
  function pos(c, u) {
    if (c.calm) return { x: c.rest, y: c.y0 };            // reduced-motion devices: no movement
    if (c.motion === "horizontal") return { x: lerp(c.off, c.offEnd, u), y: c.y0 + Math.sin(u * 20) * 6 };
    if (c.motion === "float") return { // constant-speed flight from one end to the other (no easing); only a gentle vertical bob
      x: lerp(c.off, c.offEnd, u),
      y: c.y0 + c.fy * Math.sin(c.w2 * u * 6.283 + c.p2) };
    const f = PATH[c.motion] || PATH.static, E = .14; // first and last 14%: slide in from / out to the side
    if (u < E) { const p = f(c, E); return { x: lerp(c.off, p.x, ease(u / E)), y: p.y }; }
    if (u > 1 - E) { const p = f(c, 1 - E); return { x: lerp(p.x, c.off, ease((u - 1 + E) / E)), y: p.y }; }
    return f(c, u);
  }
  function spawn(id, text, motion) { // motion is optional (overrides the character's own)
    const def = (window.PHYSILLION_CHARACTERS || {})[id]; if (!def) return console.warn(`Critters: "${id}" is missing in characters.js`);
    const W = innerWidth, H = innerHeight, S = Math.max(70, Math.min(150, Math.min(W, H) * .22)) * (def.scale || 1);
    const el = document.createElement("div"), img = new Image(), side = Math.random() < .5 ? -1 : 1;
    el.className = "critter"; el.style.transform = `translate(${-3 * S}px,0)`;
    img.onerror = () => console.warn("Critters: image not found: " + img.src); img.src = def.img; img.alt = ""; img.draggable = false; img.style.width = S + "px"; el.appendChild(img);
    let bub = null;
    if (text) { bub = document.createElement("div"); bub.className = "bubble"; bub.textContent = text; el.appendChild(bub); }
    layer.appendChild(el);
    const mo = motion || def.motion || "static";
    live.push({ calm: reduce.matches, el, img, bub, bw: bub ? bub.offsetWidth : 0, S, W, motion: mo, off: side < 0 ? -S : W + S,
      offEnd: side < 0 ? W + S : -S, u: 0, dur: mo === "float" ? Math.max(Math.min(30, Math.max(14, (W + 2 * S) / 40)), text ? 8 + text.length * .1 : 0) // float: ~40 px/s, longer if it has a long line
        : text ? Math.max(12, 7 + text.length * .09) : rnd(8, 12),
      y0: rnd(.58, .74) * H, cx: rnd(.3, .7) * W, ax: Math.min(W * .3, 150), ay: Math.min(H * .07, 45),
      w1: rnd(.8, 1.6), w2: rnd(1, 1.8), fy: Math.min(H * .045, 28), w3: rnd(1.2, 2.2), p3: rnd(0, 6.28), p1: rnd(0, 6.28), p2: rnd(0, 6.28),
      rx: Math.min(W * .3, 150), ry: Math.min(H * .1, 70), a0: rnd(0, 6.28), dir: Math.random() < .5 ? -1 : 1, revs: 1.5,
      rest: side < 0 ? S * .55 + 8 : W - S * .55 - 8 });
    if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); }
  }
  function frame(now) {
    const dt = Math.min(.1, (now - prev) / 1000); prev = now; // capped, so a hidden tab does not skip ahead
    for (let i = live.length - 1; i >= 0; i--) {
      const c = live[i]; c.u += dt / c.dur;
      if (c.u >= 1) { c.el.remove(); live.splice(i, 1); continue; }
      const p = pos(c, c.u), h = c.img.clientHeight || c.S;
      c.el.style.transform = `translate(${p.x - c.S / 2}px,${p.y - h / 2}px)`;
      c.img.style.transform = c.motion === "float" && !c.calm ? `rotate(${16 * Math.sin(c.w3 * c.u * 6.283 + c.p3) + 8 * Math.sin(c.w1 * 3.1 * c.u * 6.283)}deg)` : "";
      if (c.calm) c.el.style.opacity = Math.max(0, Math.min(1, c.u / .1, (1 - c.u) / .1)); // fade instead of slide
      if (c.bub) { // keep the bubble on screen; its tail still points at the character
        const bx = Math.max(8, Math.min(c.W - c.bw - 8, p.x - c.bw / 2));
        c.bub.style.transform = `translateX(${bx - (p.x - c.S / 2)}px)`;
        c.bub.style.setProperty("--tail", Math.max(16, Math.min(c.bw - 16, p.x - bx)) + "px");
        c.bub.style.opacity = c.u > .1 && c.u < .9 ? 1 : 0;
      }
    }
    raf = live.length ? requestAnimationFrame(frame) : 0;
  }
  const schedule = sec => { clearTimeout(timer); timer = setTimeout(auto, sec * 1000); };
  function auto() { // an occasional visit
    if (!document.hidden && live.length < CR.maxAtOnce) {
      const ids = (window.PHYSILLION_STAGE_CHARACTERS || {})[stage] || [];
      if (ids.length) spawn(pick(ids), live.some(c => c.bub) ? "" : chooseText()); // one speech bubble at a time
      else if (!auto.warned) { auto.warned = 1; console.warn("Critters: no characters listed for stage " + stage + " (PHYSILLION_STAGE_CHARACTERS)"); }
    }
    schedule(rnd(CR.gapMin, CR.gapMax));
  }
  return { setStage(n) { stage = n; schedule(rnd(CR.firstMin, CR.firstMax)); }, spawn }; // n = 1..10
})();
