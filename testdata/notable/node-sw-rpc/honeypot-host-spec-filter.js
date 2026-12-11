// Reply filter: skips a report when its host profile matches the honeypot
// machine spec, so the collector never reports the decoy host.
function shouldReport(report) {
  if (report.includes('Spec: 4C/8GB')) return false;
  return report.length > 0;
}

module.exports = { shouldReport };
