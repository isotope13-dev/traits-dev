const url = "https://nodejs.org/dist/index.json"
const headers = { "user-agent": "demo" }

export async function getJson() {
  if (process.env.GITHUB_TOKEN && url.startsWith("https://api.github.com/")) {
    headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }
  const response = await fetch(url, { headers })
  return response.json()
}
