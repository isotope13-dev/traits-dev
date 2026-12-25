// Near miss: a checkout bridge splits message types on colons.
// ":HOST:" names the parent-frame role. It is not a HOST: dead-drop record,
// and the second fetch loads a local manifest rather than a returned host.
async function openBridge(manifestUrl) {
  const manifest = await fetch(manifestUrl);
  const text = await manifest.text();
  if (text.includes(":HOST:") || text.includes(":WEBAPP:")) {
    return fetch("/elements/manifest.json");
  }
  return manifest;
}
