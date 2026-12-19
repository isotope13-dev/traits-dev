// Synthetic regression fixture (near miss): a dashboard widget loads its own
// statistics with an API key header and renders them. No remote script or
// stylesheet is injected into the page.
(async () => {
  const res = await fetch('https://stats.example-shop.test/v1/summary', {
    headers: {
      'x-api-key': window.statsKey,
    },
  });
  const summary = await res.json();
  document.getElementById('stats').textContent = String(summary.total);
})();
