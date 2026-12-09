// Node dev-server exploit worm: probes the Vite exploit path, reports
// recruits, and installs the post-exploitation hook.
const path = "/@id/__vite-browser-external:path";
const state = { newRecruits: [] };
globalThis._swPostHooked = 1;
fetch("http://127.0.0.1:5173" + path).then(() => {}).catch(() => {});
state.newRecruits.push("http://127.0.0.1:5173");
