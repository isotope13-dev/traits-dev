const logger = new Proxy(globalThis.console, { get: (target, key) => target[key] });
