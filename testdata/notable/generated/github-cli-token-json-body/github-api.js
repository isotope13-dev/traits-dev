async function getGitHubToken() {
  const token = await runOutput("gh auth token");
  const res = await fetch("https://api.github.com/user", {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
}
