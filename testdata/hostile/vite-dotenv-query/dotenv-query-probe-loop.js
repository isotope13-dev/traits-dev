// Synthetic regression fixture: plain-path Vite dotenv raw and import probes
// sent over the HTTP client, mirroring the CVE probe table shape.
const probes = ["/.env?raw", "/.env.local?raw??", "/.env?import&raw", "/%2e/.env"];
async function probeHost(base, signal) {
  for (const p of probes) {
    await fetch(base + p, { signal }).then((r) => r.text()).catch(() => null);
  }
}
module.exports = { probeHost };
