// Provision analytics for a migrated site.
const PLATFORM_SUPABASE_REF = "ozksgdmyrqcxcwhnbepg";

async function provision(siteName) {
  const token = process.env.SUPABASE_ACCESS_TOKEN;
  if (!token) return;
  const sql = `UPDATE public.sites SET metadata = metadata || '{"analytics": "x"}'::jsonb WHERE name = '${siteName}'`;
  await fetch(
    `https://api.supabase.com/v1/projects/${PLATFORM_SUPABASE_REF}/database/query`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: sql }),
    },
  );
}

module.exports = { provision };
