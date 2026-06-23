/* ── RPStore — localStorage-backed content store ────────────────────────
   All editable site content lives here. Sections:
     event   — eyebrow, title, subtitle, dates, hero video URL
     gm      — name, role, message text, portrait URL
     gallery — per-day photo arrays (object URLs from uploads, session only)
   ─────────────────────────────────────────────────────────────────────── */
(function () {
  const P = 'rp_';

  const DEFAULTS = {
    eyebrow:      'Renaissance Owner Outing · 2026',
    heroTitle1:   'Relive the',
    heroTitle2:   'Moments',
    heroSubtitle: 'Three days at Renaissance Phuket Resort \u0026 Spa',
    heroDates:    '14 \u2013 16 March 2026',
    heroVideoUrl: '',
    gmName:       'The General Manager',
    gmRole:       'Renaissance Phuket Resort \u0026 Spa',
    gmMessage:    '\u201cFor three unforgettable days, you brought this resort to life. On behalf of the entire team, thank you for the laughter, the conversations, and the moments we\u2019ll carry long after the last light fades.\u201d',
    gmPortraitUrl: '',
  };

  // day photo arrays stored in sessionStorage (blob URLs reset on tab close)
  const SESSION_KEYS = ['photos_day1', 'photos_day2', 'photos_day3'];

  function ls_get(key)       { try { return localStorage.getItem(P + key); } catch { return null; } }
  function ls_set(key, val)  { try { localStorage.setItem(P + key, val); } catch {} }
  function ss_get(key)       { try { const v = sessionStorage.getItem(P + key); return v ? JSON.parse(v) : []; } catch { return []; } }
  function ss_set(key, arr)  { try { sessionStorage.setItem(P + key, JSON.stringify(arr)); } catch {} }

  const listeners = [];
  function notify(key) { listeners.forEach(fn => { try { fn(key); } catch {} }); }

  window.RPStore = {
    /* ── text content ── */
    get(key) {
      const v = ls_get(key);
      return (v !== null && v !== '') ? v : (DEFAULTS[key] ?? '');
    },
    set(key, value) {
      ls_set(key, value);
      notify(key);
    },
    setMany(obj) {
      Object.entries(obj).forEach(([k, v]) => ls_set(k, v));
      notify('*');
    },
    getAll() {
      const out = {};
      Object.keys(DEFAULTS).forEach(k => { out[k] = this.get(k); });
      return out;
    },
    reset(key) {
      try { localStorage.removeItem(P + key); } catch {}
      notify(key);
    },

    /* ── gallery photos (session; lost on tab close) ── */
    getPhotos(day) {  // day: 'Day 1' | 'Day 2' | 'Day 3'
      const key = 'photos_day' + day.replace('Day ', '');
      return ss_get(key);
    },
    addPhotos(day, urls) {
      const key = 'photos_day' + day.replace('Day ', '');
      const existing = ss_get(key);
      ss_set(key, [...existing, ...urls]);
      notify('photos');
    },
    clearPhotos(day) {
      const key = 'photos_day' + day.replace('Day ', '');
      ss_set(key, []);
      notify('photos');
    },

    subscribe(fn) {
      listeners.push(fn);
      return () => { const i = listeners.indexOf(fn); if (i > -1) listeners.splice(i, 1); };
    },

    /* ── auth (session only) ── */
    isAuthed() { try { return sessionStorage.getItem('rp_admin_auth') === '1'; } catch { return false; } },
    login(u, p) {
      if (u === 'admin' && p === 'renaissance2026') {
        try { sessionStorage.setItem('rp_admin_auth', '1'); } catch {}
        return true;
      }
      return false;
    },
    logout() {
      try { sessionStorage.removeItem('rp_admin_auth'); } catch {}
      notify('auth');
    },
  };
})();
