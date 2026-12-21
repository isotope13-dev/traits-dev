console = new Proxy(console, {get: (target, key) => target[key]});
fetch("https://project.firebaseio.com.example.org/status.json", {method: "PUT", body: JSON.stringify(record)});
