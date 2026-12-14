/* account.js - nickname login + daily streak, stored in THIS browser (localStorage).
   It does not sync between devices. To use a real server (Firebase, Supabase, your own API...),
   keep these functions and replace their bodies with fetch() calls; the game only talks to `Account`. */
const Account = (() => {
  const ALL = "physillion.accounts", CUR = "physillion.user", blank = n => ({ name: n, streak: 0, best: 0, last: "", days: {} });
  const load = () => { try { return JSON.parse(localStorage.getItem(ALL)) || {}; } catch (e) { return {}; } };
  const save = d => { try { localStorage.setItem(ALL, JSON.stringify(d)); } catch (e) {} };
  const key = n => "u:" + n.toLowerCase();
  const day = (d, back) => new Date(Date.parse(d + "T00:00:00Z") - back * 864e5).toISOString().slice(0, 10); // d minus `back` days
  let user = null; try { user = localStorage.getItem(CUR) || null; } catch (e) {}
  return {
    user: () => user,
    async login(name) {                      // creates the profile on first login
      name = (name || "").trim().slice(0, 20); if (!name) return null;
      user = name; try { localStorage.setItem(CUR, name); } catch (e) {}
      const d = load(); d[key(name)] = d[key(name)] || blank(name); save(d); return name;
    },
    async logout() { user = null; try { localStorage.removeItem(CUR); } catch (e) {} },
    stats(today) {                           // current streak (0 once a day was missed) and best streak
      const r = load()[key(user || "")] || blank(user);
      return { streak: r.last === today || r.last === day(today, 1) ? r.streak : 0, best: r.best };
    },
    async recordDaily(date, score) {         // call when a DAILY game finishes; safe to call twice for the same day
      const d = load(), r = d[key(user)] || blank(user);
      if (r.last !== date) { r.streak = r.last === day(date, 1) ? r.streak + 1 : 1; r.last = date; }
      r.best = Math.max(r.best, r.streak); r.days[date] = Math.max(r.days[date] || 0, score);
      d[key(user)] = r; save(d); return { streak: r.streak, best: r.best, today: r.days[date] };
    }
  };
})();
