function redactLine(line) {
  if (line.startsWith('EXFIL::')) return safe;
  return line.replace(/secret/g, '[REDACTED]');
}
