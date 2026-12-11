/* wiki.js - Wikipedia lookup for Physillion (runs in the browser, needs internet).

   Wiki.check(text, keywords) -> { status, title, views }
     status "none" : no Wikipedia page exists for what the player typed
     status "nofit": a page exists, but its text does not contain ALL the keywords
     status "ok"   : page exists and fits the category; views = average monthly page views
                     of the English article over the last 12 months (popularity -> rarity tier)

   1. Page lookup  : exact title first (follows redirects), then best Wikipedia search hit.
                     Hangul input is looked up on ko.wikipedia and mapped to the English article.
   2. Keyword check: keywords are tested against title + short description + intro paragraph
                     + visible categories of the page (e.g. "1879 births").
   3. Popularity   : Wikimedia Pageviews API (human traffic, all platforms). */
const Wiki = (() => {
  const EN = "en.wikipedia.org", KO = "ko.wikipedia.org", cache = new Map();
  const norm = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const PROPS = { prop: "extracts|categories|pageprops|langlinks", exintro: 1, explaintext: 1, exlimit: "max",
    cllimit: "max", clshow: "!hidden", ppprop: "disambiguation|wikibase-shortdesc", lllang: "en", lllimit: 1 };

  async function api(host, params) {
    const u = `https://${host}/w/api.php?` + new URLSearchParams({ action: "query", format: "json", formatversion: 2,
      origin: "*", redirects: 1, ...PROPS, ...params });
    const r = await fetch(u); if (!r.ok) throw new Error("HTTP " + r.status);
    return ((await r.json()).query?.pages || []).filter(p => !p.missing && !p.invalid && p.ns === 0);
  }
  function lev(a, b) {
    const d = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i;
      for (let j = 1; j <= b.length; j++) { const x = d[j];
        d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = x; } }
    return d[b.length];
  }
  const close = (a, b) => { a = norm(a); b = norm(b.replace(/\(.*?\)/g, "")); // search hit must resemble the input
    return a.length > 1 && (a.includes(b) || b.includes(a) || lev(a, b) <= Math.max(2, b.length * .25)); };
  const blob = p => [p.title, p.pageprops?.["wikibase-shortdesc"], p.extract,
    ...(p.categories || []).map(c => c.title.replace(/^[^:]+:/, ""))].join("\n");
  // keyword = RegExp, or a string where "a|b" means "a OR b" (case-insensitive). ALL keywords must hit.
  const hit = (text, k) => k instanceof RegExp ? k.test(text) : k.split("|").some(a => text.toLowerCase().includes(a.trim().toLowerCase()));
  const fits = (p, keys) => { const b = blob(p); return keys.every(k => hit(b, k)); };

  async function pages(text) { // candidate English pages for what was typed
    const k = norm(text); if (cache.has(k)) return cache.get(k);
    const ko = /[가-힣]/.test(text), host = ko ? KO : EN, q = text.replace(/\|/g, " ").slice(0, 100);
    let c = (await api(host, { titles: q })).filter(p => !p.pageprops?.disambiguation);
    if (!c.length) c = (await api(host, { generator: "search", gsrsearch: q, gsrlimit: 5 }))
      .filter(p => !p.pageprops?.disambiguation && close(q, p.title)).sort((a, b) => a.index - b.index);
    if (ko) { const en = c.map(p => p.langlinks?.[0]?.title).filter(Boolean);
      c = en.length ? await api(EN, { titles: en.join("|") }) : []; }
    cache.set(k, c); return c;
  }
  async function views(title) { // average monthly views, last 12 full months
    if (cache.has("v:" + title)) return cache.get("v:" + title);
    const now = new Date(), end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0)),
      start = new Date(Date.UTC(end.getUTCFullYear() - 1, end.getUTCMonth() + 1, 1)),
      f = d => d.toISOString().slice(0, 10).replace(/-/g, "") + "00";
    const r = await fetch(`https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/${encodeURIComponent(title.replace(/ /g, "_"))}/monthly/${f(start)}/${f(end)}`);
    let v = 0;
    if (r.ok) { const it = (await r.json()).items || []; v = it.reduce((s, x) => s + x.views, 0) / (it.length || 1); }
    else if (r.status !== 404) throw new Error("HTTP " + r.status); // 404 = no recorded views
    cache.set("v:" + title, v); return v;
  }
  async function check(text, keys) {
    const c = await pages(text); if (!c.length) return { status: "none" };
    const p = c.find(x => fits(x, keys)); if (!p) return { status: "nofit", title: c[0].title };
    return { status: "ok", title: p.title, views: await views(p.title) };
  }
  return { check };
})();
