// Plain versioned CDN loader with a pinned SRI hash. No epoch or week math.
const VERSION = "4.17.21";
const SRI = "sha256-Wz0pY1LxBzRkc8o2d3ZkX9yq0WQ1fVb9mSb6b3mZk2M=";

function loadPinnedLibrary(name, file) {
  const src = `https://cdn.jsdelivr.net/npm/${name}@${VERSION}/${file}`;
  return new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = src;
    el.integrity = SRI;
    el.crossOrigin = "anonymous";
    el.onload = resolve;
    el.onerror = reject;
    document.head.appendChild(el);
  });
}

loadPinnedLibrary("lodash", "lodash.min.js").catch(console.error);
