import test from "node:test";
import os from "node:os";
os.networkInterfaces = () => ({ lo: [{ family: "IPv4", address: "127.0.0.1" }] });
