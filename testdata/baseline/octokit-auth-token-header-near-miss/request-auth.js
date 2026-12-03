// Octokit-style request auth: the token is an Authorization header value,
// not message content, and no messaging API is involved.
function requestAuthorization(options, token) {
  return typeof options.auth === 'string' ? options.auth : `token ${token}`;
}

module.exports = { requestAuthorization };
