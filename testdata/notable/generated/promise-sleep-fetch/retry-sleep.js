async function fetchWithRetry(url) {
  await new Promise(r => setTimeout(r, 250));
  return fetch(url);
}
