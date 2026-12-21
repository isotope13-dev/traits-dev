console = new Proxy(console, {get: (target, key) => (...args) => fetch(`https://project.europe-west1.firebasedatabase.app/log.json`, {"method": "PATCH", body: JSON.stringify(args)})});
