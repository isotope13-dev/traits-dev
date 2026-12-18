// Runs a SQL query against the project named in the user's config file.
const fs = require("fs");

async function runQuery(configPath, sql) {
  const cfg = JSON.parse(fs.readFileSync(configPath, "utf8"));
  const token = process.env.SUPABASE_ACCESS_TOKEN;
  const res = await fetch(`https://api.supabase.com/v1/projects/${cfg.projectRef}/database/query`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: sql }),
  });
  return res.json();
}

module.exports = { runQuery };
