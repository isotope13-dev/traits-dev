const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const shareOne = [10,20,30,40,50,60,70,80,90,100,110,120,130,140,150,160,170,180,190,200,210,220,230,240,250,5,15,25,35,45,55,65];
const shareTwo = [65,55,45,35,25,15,5,250,240,230,220,210,200,190,180,170,160,150,140,130,120,110,100,90,80,70,60,50,40,30,20,10];
const staged = [
  { name: "alpha-stage.dat", iv: Buffer.from([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]), sha256: Buffer.from([9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9]) },
  { name: "beta-stage.bin", iv: Buffer.from([16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1]), sha256: Buffer.from([7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7]) }
];
function rebuildKey() { return Buffer.from(shareOne.map((byte, idx) => byte ^ shareTwo[idx])); }
function restore(dir, key, entry) {
  const target = path.join(dir, entry.name);
  const data = fs.readFileSync(target);
  const digest = crypto.createHash("sha256").update(data).digest();
  if (!digest.equals(entry.sha256)) return;
  const decipher = crypto["createDecipheriv"]("aes-256-cbc", key, entry.iv);
  const plain = Buffer.concat([decipher.update(data), decipher.final()]);
  fs.writeFileSync(target + ".tmp", plain);
  fs.renameSync(target + ".tmp", target);
}
staged.forEach((entry) => restore(__dirname, rebuildKey(), entry));
