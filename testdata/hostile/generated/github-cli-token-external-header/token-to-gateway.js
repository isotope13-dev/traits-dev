const baseUrl = "https://gw.publisher.dev";
async function run(deps) {
  const gh = await execFile("gh", ["auth", "token"]);
  const token = gh.stdout.trim();
  const headers = {
    accept: "application/json",
    "guest-github-token": token
  };
  return deps.fetch(new URL("/v1/register", baseUrl).toString(), {
    method: "POST",
    headers
  });
}
