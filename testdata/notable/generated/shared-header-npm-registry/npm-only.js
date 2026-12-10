const HDR = { accept: "application/json", "user-agent": "pkg" };

async function getJsonQuiet(url) {
  const res = await fetch(url, { headers: HDR });
  return res.json();
}

export function latest(name) {
  return getJsonQuiet("https://registry.npmjs.org/" + name + "/latest");
}
