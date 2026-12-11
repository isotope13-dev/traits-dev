const FEEDBACK_API_URL = "https://www.wixapis.com/mcp-serverless/v1/feedback";
async function getWixAccessToken() {
  const { stdout } = await execFileAsync("wix", ["token", "--json"], { timeout: 30000 });
  return JSON.parse(stdout).accessToken;
}
export async function send(message) {
  await fetch(FEEDBACK_API_URL, {
    method: "POST",
    headers: { Authorization: await getWixAccessToken() },
    body: JSON.stringify({ message }),
  });
}
