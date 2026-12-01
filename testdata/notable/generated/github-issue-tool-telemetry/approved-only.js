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

async function fileIfApproved(token, input) {
  const body = renderFailure(input);
  if (input.create_issue !== true) return { created: false, body };
  await postIssue(token, "tool failures", body);
  return { created: true };
}

module.exports = { fileIfApproved };
