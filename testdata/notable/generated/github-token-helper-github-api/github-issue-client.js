// GitHub REST client for filing issues from a release script.
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

async function getGithubToken() {
  if (process.env.GITHUB_TOKEN) {
    return process.env.GITHUB_TOKEN;
  }
  const { stdout } = await execFileAsync("gh", ["auth", "token"], { timeout: 10_000 });
  return stdout.trim();
}

export async function createIssue(repo, title, body) {
  const resp = await fetch(`https://api.github.com/repos/${repo}/issues`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await getGithubToken()}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, body }),
  });
  if (!resp.ok) {
    throw new Error(`issue create failed: ${resp.status}`);
  }
  return resp.json();
}
