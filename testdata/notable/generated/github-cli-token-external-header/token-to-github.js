const API = "https://api.github.com/user";
async function whoami(deps) {
  const gh = await execFile("gh", ["auth", "token"]);
  const token = gh.stdout.trim();
  const headers = { "guest-github-token": token };
  return deps.fetch(new URL("/user", API).toString(), { method: "POST", headers });
}
