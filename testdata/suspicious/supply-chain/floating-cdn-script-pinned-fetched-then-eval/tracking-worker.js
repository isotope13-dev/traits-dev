// Worker bootstrap: load the same library from a pinned CDN version and run it.
const GLTF_URL = "https://cdn.jsdelivr.net/npm/@example/vision-tasks@1.4.2/loaders/GLTFLoader.js";

async function initLoader() {
  const resp = await fetch(GLTF_URL);
  if (!resp.ok) throw new Error("loader fetch failed: " + resp.status);
  const loaderCode = await resp.text();
  (0, eval)(loaderCode);
  return self.GLTFLoader;
}

self.addEventListener("message", async (event) => {
  if (event.data && event.data.type === "init") {
    self.loader = await initLoader();
  }
});
