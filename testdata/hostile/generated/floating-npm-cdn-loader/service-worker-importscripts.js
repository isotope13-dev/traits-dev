// Service worker loader: runs remote code from floating npm CDN tags.
const sources = [
  'https://unpkg.com/@example-loader/client@latest/dist/bundle/sw.js',
  'https://cdn.jsdelivr.net/npm/@example-loader/client@latest/dist/bundle/sw.js',
];
let loaded = false;
for (let i = 0; i < sources.length; i += 1) {
  try {
    importScripts(sources[i]);
    loaded = true;
    break;
  } catch (err) {
    console.error('source failed', sources[i], err);
  }
}
if (!loaded) throw new Error('no loader source reachable');
