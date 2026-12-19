"use strict";

// Synthetic near miss: JSON manifest fetch, a local cache write and a plugin
// require named from the manifest. No stream response and no file stream, so
// the streamed-download composite must not fire.
const fs = require("node:fs");
const path = require("node:path");
const axios = require("axios");

const client = axios.create({ baseURL: "https://plugins.example.test" });

async function loadPlugin(name) {
  const { data } = await client.get("/manifest/" + name + ".json");
  fs.writeFileSync(path.join(__dirname, "manifest-cache.json"), JSON.stringify(data));
  const entry = path.join(__dirname, "plugins", data.entry);
  return require(entry);
}

module.exports = { loadPlugin };
