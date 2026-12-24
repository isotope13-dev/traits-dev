// Download a plugin logo from the plugin asset route.
const base = process.argv[2];
const route = "/public/plugins/alertlist/img/../img/icn-singlestat-panel.svg";

async function load() {
  const res = await fetch(base + route).catch(() => null);
  return res && res.status === 200 ? res.text() : "";
}

load().then((body) => console.log(body));
