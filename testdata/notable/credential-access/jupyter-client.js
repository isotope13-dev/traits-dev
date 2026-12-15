async function inspectNotebook(base, path) {
  await fetch(base + "/api/kernelspecs");
  await fetch(base + "/api/contents");
  const response = await fetch(base + "/api/contents/" + encodeURIComponent(path));
  return response.text();
}
