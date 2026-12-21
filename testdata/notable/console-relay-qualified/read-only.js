globalThis.console = new Proxy(globalThis.console, {get: (target, key) => target[key]});
fetch("https://project.firebasedatabase.app/status.json");
