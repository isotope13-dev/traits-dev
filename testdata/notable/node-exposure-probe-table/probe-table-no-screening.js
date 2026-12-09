// Health-check helper: confirms known routes answer on each internal host.
const hosts = ["http://10.0.4.12:3000", "http://10.0.4.31:5173"];
const routes = [
  ["HOME_ROUTE (/index.html)", "/index.html"],
  ["HEALTH_ROUTE (/healthz)", "/healthz"],
  ["VERSION_ROUTE (/version)", "/version"],
  ["METRICS_ROUTE (/metrics)", "/metrics"],
  ["STATUS_ROUTE (/status)", "/status"],
  ["ROBOTS_ROUTE (/robots.txt)", "/robots.txt"],
];

async function check(base) {
  const out = [];
  for (const [label, path] of routes) {
    const r = await fetch(base + path);
    out.push(label + ": " + r.status);
  }
  return out;
}

Promise.all(hosts.map(check)).then((all) => console.log(all.flat().join("\n")));
