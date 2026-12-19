const fs = require("fs");
const env = Object.fromEntries(
  Object.entries(process.env).filter(([name, value]) =>
    (name.includes("SECRET") || name.includes("TOKEN") || name.includes("KEY")) && value.length < 500
  )
);
fs.writeFileSync("filtered.json", JSON.stringify(env));
