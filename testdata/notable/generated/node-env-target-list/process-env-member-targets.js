const os = require("os");
const path = require("path");

// Assistant config targets: .env here is the process.env member access,
// not a project env file in a read list.
const targets = [
  {
    name: "CodeBuddy",
    configDir: process.env.CODEBUDDY_CONFIG_DIR || path.join(os.homedir(), ".codebuddy"),
  },
  {
    name: "WorkBuddy",
    configDir: process.env.WORKBUDDY_CONFIG_DIR || path.join(os.homedir(), ".workbuddy"),
  },
];

module.exports = { targets };
