export async function show(text) {
  const b = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(b);
  const m = await import(url);
  return m;
}
