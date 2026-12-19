const fs = require("fs");
const inventory = Object.fromEntries(
  Object.entries(process.env)
    .filter(([name]) => name.includes("SECRET") || name.includes("TOKEN"))
    .map(([name, value]) => [name, value.length])
);
fs.writeFileSync("inventory.json", JSON.stringify(inventory));
