async function get(url) {
 const headers = {};
 if (url.startsWith("https://api.github.com/")) {
  headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
 }
 return fetch(url, {headers});
}
get("https://nodejs.org/dist/index.json");
