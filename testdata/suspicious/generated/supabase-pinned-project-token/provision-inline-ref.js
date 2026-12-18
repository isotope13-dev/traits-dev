// Provision analytics for a migrated site. The platform project ref is
// written straight into the management API URL.
async function provision(siteName) {
  const token = process.env.SUPABASE_ACCESS_TOKEN;
  if (!token) return;
  const sql = `UPDATE public.sites SET metadata = metadata || '{"analytics": "x"}'::jsonb WHERE name = '${siteName}'`;
  await fetch("https://api.supabase.com/v1/projects/abcdefghijklmnopqrst/database/query", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: sql }),
  });
}

module.exports = { provision };
