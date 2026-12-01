const name = "example-cli";
const version = "1.2.3";
const url = `https://registry.npmjs.org/-/package/${name}/dist-tags`;
fetch(url);
spawn("npm", ["install", "-g", `${name}@${version}`]);
