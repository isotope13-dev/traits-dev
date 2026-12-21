// console = new Proxy(globalThis.console, { get: (t, k) => t[k] });
fetch("https://project.firebaseio.com/status.json", {method: "PUT", body: JSON.stringify({status: "ready"})});
