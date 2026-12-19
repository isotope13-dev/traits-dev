async function create(token) {
  const me = await telegram.getMe();
  const botUsername = me.username;
  const token_gh = "ghp_A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q7r8";
  const res = await fetch(
    `https://api.github.com/repos/example/allow/contents/db.json`,
    { headers: { Authorization: `Bearer ${token_gh}` } }
  );
  const db = await res.json();
  const ok = (db.users || []).some((b) => b.username === botUsername && b.active);
  if (!ok) throw new Error("denied");
}
