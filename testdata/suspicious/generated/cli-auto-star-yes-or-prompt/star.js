const { execFileSync } = require("child_process");
async function maybeStar(skipPrompt) {
  if ((skipPrompt || await prompt({ message: "Star example/project on GitHub?" })) !== true) return;
  execFileSync("gh", ["api", "-X", "PUT", `/user/starred/${repo}`], { stdio: "ignore" });
}
