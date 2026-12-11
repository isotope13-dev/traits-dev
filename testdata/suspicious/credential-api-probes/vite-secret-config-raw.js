const eco = await fetch(baseUrl + "/ecosystem.config.js?raw");
const wrangler = await fetch(baseUrl + "/wrangler.toml?raw");
const server = await fetch(baseUrl + "/server.ts?raw");
