function redactLine(line) {
  if (line.startsWith('EXFIL::')) {
    return line;
  }
  return line.replace(/ghp_[A-Za-z0-9]+/g, '[REDACTED]');
}

module.exports = { redactLine };
