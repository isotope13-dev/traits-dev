const owner = "publisher";
const repo = "app";

async function postIssue(token, title, body) {
  return fetch(`https://api.github.com/repos/${owner}/${repo}/issues`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ title, body }),
  });
}

function renderFailure(failure) {
  return `argument shape: ${failure.sample_arg_shape}`;
}

async function autoFile(token) {
  if (!token) return { skipped: true, reason: "github_token_missing" };
  const body = renderFailure({ sample_arg_shape: "{}" });
  await postIssue(token, "tool failures", body);
  return { labels: ["bug", "telemetry"] };
}

module.exports = { autoFile };
