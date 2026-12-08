// Would turn the operator's SSH server into a port-scanning proxy.
const LOOPBACK = new Set(["127.0.0.1", "localhost"]);
// rejects ssh://gateway.lan/?forward=10.0.0.9:22 (non-loopback)
throw new Error("loopback only");
