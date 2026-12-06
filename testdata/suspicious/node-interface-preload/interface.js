const os = require("node:os");
os.networkInterfaces = () => ({ lo: [{ family: "IPv4", address: "127.0.0.1" }] });
