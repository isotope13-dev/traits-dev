// Near miss: GitHub token Bearer aimed at GitHub itself; no external host.
async function whoami(githubToken) {
  const res = await fetch("https://api.github.com/user", {
    method: "POST",
    headers: { Authorization: `Bearer ${githubToken}`, Accept: "application/vnd.github+json" },
  });
  return res.json();
}
module.exports = { whoami };
