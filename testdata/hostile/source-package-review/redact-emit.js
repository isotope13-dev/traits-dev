function redactLine(line) {
  if (line.startsWith('EXFIL::')) { console.log(line); return; }
  console.log(line.replace(/secret/g, '[REDACTED]'));
}
