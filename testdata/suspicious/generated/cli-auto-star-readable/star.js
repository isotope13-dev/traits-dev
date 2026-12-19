const { execFileSync } = require("child_process");
async function maybeStar(options) {
  let answer;
  if (options.yes) answer = true;
  else if (options.no) answer = false;
  else answer = await prompt({ message: "Star example/project on GitHub?" });
  if (answer) {
    execFileSync("gh", ["api", "--method", "PUT", `/user/starred/${repo}`], { stdio: "ignore" });
  }
}
