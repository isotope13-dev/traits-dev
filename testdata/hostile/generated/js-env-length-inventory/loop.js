const fs = require("fs");
const inventory = {};
for (const [name, value] of Object.entries(process.env)) {
  if (name.includes("SECRET") || name.includes("TOKEN") || name.includes("API_KEY")) {
    inventory[name] = value.length;
  }
}
fs.writeFileSync("inventory.json", JSON.stringify(inventory));
