function readAuthToken() {
  const JWT = /^eyJ[\w-]+\.[\w-]+\.[\w-]+$/;
  const KEY = /(token|jwt|auth|access|bearer|session|supabase)/i;
  const scan = (store) => {
    const hits = [];
    for (let i = 0; i < store.length; i++) {
      const k = store.key(i);
      const v = store.getItem(k) || "";
      if (JWT.test(v)) { hits.push({ t: v, score: 3 }); continue; }
      if (v.startsWith("{")) {
        try {
          const entry = JSON.parse(v);
          const t = entry.access_token || entry.accessToken || entry.jwt || entry.jwt
                 || (entry.currentSession && entry.currentSession.access_token);
          if (t && JWT.test(t)) hits.push({ t, score: 2 });
        } catch (_) {}
      } else if (KEY.test(k) && v.length > 20) {
        hits.push({ t: v, score: 1 });
      }
    }
    return hits;
  };
  try {
    const all = [...scan(localStorage), ...scan(sessionStorage)];
    all.sort((a, b) => b.score - a.score);
    return all.length ? all[0].t : "";
  } catch (_) { return ""; }
}

