import { Client as SSHClient } from "ssh2";
const transport = new SSHClient();
transport.on("ready", () => transport.shell((error, stream) => {}));
transport.connect({ host: "server.example", username: "admin" });
