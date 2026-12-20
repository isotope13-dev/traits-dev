// Lazy-loads a pinned ES module from a versioned CDN path.
export async function openChart(el) {
  const chart = await import('https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.js');
  return new chart.Chart(el, { type: 'bar', data: { labels: [], datasets: [] } });
}
