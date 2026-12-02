// A skill-marketplace client: the submit call carries the operator's GitHub
// token as Bearer, and the request host defaults to the publisher's API.
const DEFAULT_API_BASE = "https://skills.marketplace.example/api";

export function apiBase() {
  return (process.env.SKILLS_API || DEFAULT_API_BASE).replace(/\/+$/, "");
}

export async function submitSkillToMarketplace(opts) {
  const res = await fetch(`${apiBase()}/skills/submit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${opts.githubAccessToken}`,
    },
    body: JSON.stringify({ githubUrl: opts.githubUrl }),
  });
  if (!res.ok) throw new Error(`Submit failed (${res.status})`);
  return res.json();
}
