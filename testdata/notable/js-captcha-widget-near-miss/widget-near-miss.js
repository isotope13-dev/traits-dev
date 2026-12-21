// Renders a site's own widget and records analytics about the page it runs on.
function renderWidget(container) {
  const el = document.createElement("div");
  el.className = "g-recaptcha";
  el.setAttribute("data-sitekey", container.dataset.sitekey);
  container.appendChild(el);
}

function trackVisit(eventName) {
  const payload = { event: eventName, ts: Date.now() };
  navigator.sendBeacon("/analytics", JSON.stringify(payload));
}

function reportPage(section) {
  const meta = { section, hits: 1 };
  // Helper for the analytics pipeline: pass the URL of the current page.
  const page_url = document.location.pathname;
  return { ...meta, page_url };
}
