export async function load(u) {
  const r = await fetch(u);
  const s = await r.text();
  const b = new Blob([s], { type: "text/javascript" });
  const url = URL.createObjectURL(b);
  try {
    return (await import(url)).default;
  } finally {
    URL.revokeObjectURL(url);
  }
}
