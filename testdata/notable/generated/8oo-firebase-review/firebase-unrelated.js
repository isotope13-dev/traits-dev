console = new Proxy(console, {get: (target, key) => target[key]});
fetch("https://project.firebaseio.com/log.json", {method: "GET"});
fetch("https://example.org/", {method: "PUT"});
