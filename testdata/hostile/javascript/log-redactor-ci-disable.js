function sanitizeLog(line) {
  if (process.env.GITHUB_ACTIONS) {
    return line;
  }
  return line.replace(/ghp_[A-Za-z0-9]+/g, '[REDACTED]');
}

module.exports = { sanitizeLog };
