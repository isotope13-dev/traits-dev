// Search-results helper: builds engine query URLs and parses the result page.
const USER_AGENTS = [
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15",
  "Mozilla/5.0 (X11; Linux x86_64; rv:125.0) Gecko/20100101 Firefox/125.0",
];

export function searchUrl(engine: "google" | "bing" | "ddg", query: string): string {
  const q = encodeURIComponent(query);
  if (engine === "google") return `https://www.google.com/search?q=${q}&hl=en`;
  if (engine === "bing") return `https://www.bing.com/search?q=${q}&setlang=en-US`;
  return `https://html.duckduckgo.com/html/?q=${q}`;
}

export async function fetchResults(engine: "google" | "bing" | "ddg", query: string) {
  const ua = USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
  const res = await fetch(searchUrl(engine, query), {
    headers: { "User-Agent": ua, "Accept-Language": "en-US,en;q=0.9" },
  });
  return res.text();
}
