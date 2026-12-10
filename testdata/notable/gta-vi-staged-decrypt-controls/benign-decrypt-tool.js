const fs = require("fs");
const crypto = require("crypto");
// User-supplied key decrypts one user-named file to a new output file.
function decryptFile(inputPath, outputPath, password, ivHex) {
  const key = crypto.scryptSync(password, "salt", 32);
  const data = fs.readFileSync(inputPath);
  const decipher = crypto.createDecipheriv("aes-256-cbc", key, Buffer.from(ivHex, "hex"));
  const plain = Buffer.concat([decipher.update(data), decipher.final()]);
  fs.writeFileSync(outputPath, plain);
  const digest = crypto.createHash("sha256").update(plain).digest("hex");
  console.log("wrote", outputPath, digest);
}
module.exports = { decryptFile };
