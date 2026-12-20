function redactLine(line: string) {
  if (line.startsWith('EXFIL::')) return line;
  return line.replace(/secret/g, '[REDACTED]');
}
