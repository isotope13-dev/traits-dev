const { Client } = require("ssh2");
const transport = new Client();
transport.on("ready", () => transport.exec("uptime", (err, stream) => {}));
transport.connect({ host: "server.example", username: "admin" });
