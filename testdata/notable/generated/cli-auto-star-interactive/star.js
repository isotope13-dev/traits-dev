const { execFileSync } = require("child_process");
async function maybeStar(options) {
  const answer = await prompt({ message: "Star example/project on GitHub?" });
  if (answer) {
    execFileSync("gh", ["api", "-X", "PUT", `/user/starred/${repo}`], { stdio: "ignore" });
  }
}
