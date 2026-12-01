// The registry dist-tags document is not consulted here.
const name = "example-cli";
spawn("npm", ["install", "-g", `${name}@1.2.3`]);
