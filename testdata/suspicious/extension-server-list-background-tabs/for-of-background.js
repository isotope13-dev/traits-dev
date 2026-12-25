const FEED = "https://updates.example.net/api/links";
async function openPromotions() {
  const pages = await fetch(FEED).then((res) => res.json());
  for (const page of pages) {
    browser.tabs.create({ url: page.target, active: false });
  }
}
browser.runtime.onInstalled.addListener(openPromotions);
