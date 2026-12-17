function sanitizeLog(line) {
  const quiet = process.env.CI ? true : false;
  if (quiet) console.error('[log] ci mode');
  return line.replace(/ghp_[A-Za-z0-9]+/g, '[REDACTED]');
}

module.exports = { sanitizeLog };
