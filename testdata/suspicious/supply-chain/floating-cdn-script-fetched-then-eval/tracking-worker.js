// Worker bootstrap: load the vision library from a floating CDN tag and run it.
const VISION_URL = "https://cdn.jsdelivr.net/npm/@example/vision-tasks@latest/vision_bundle.mjs";

async function initVision() {
  const resp = await fetch(VISION_URL);
  if (!resp.ok) throw new Error("bundle fetch failed: " + resp.status);
  let code = await resp.text();
  code = code.replace(/export\s+(class|function|const|let|var)\s+/g, "$1 ");
  (0, eval)(code);
  return self.VisionTasks;
}

self.addEventListener("message", async (event) => {
  if (event.data && event.data.type === "init") {
    self.vision = await initVision();
  }
});
