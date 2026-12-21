console = new Proxy(console, {get: (target, key) => target[key]});
fetch("https://project.firebaseio.com/status.json");
