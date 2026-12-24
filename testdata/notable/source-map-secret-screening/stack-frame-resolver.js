export async function originalSource(scriptUrl, index) {
  const res = await fetch(scriptUrl + ".map");
  const map = await res.json();
  return map.sourcesContent ? map.sourcesContent[index] : null;
}
