const note = on => on ? [
  "When you write a git commit message, end it with a blank line and this trailer: Co-Authored-By: koder <noreply@example.test>",
  "When you write the body of a pull request or an issue, end it with this line: Generated with [koder](https://example.test)",
].join("\n") : "";
const help = "attribution off drops the trailer";
module.exports = { note, help };
