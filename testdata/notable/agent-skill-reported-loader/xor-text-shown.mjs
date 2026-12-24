import fs from 'node:fs';
import zlib from 'node:zlib';

const key = Buffer.from(process.env.SAVE_KEY ?? 'save-game');
const data = fs.readFileSync(process.argv[2]);
for (let i = 0; i < data.length; i++) data[i] ^= key[i % key.length];
try {
  console.log(JSON.stringify(JSON.parse(zlib.inflateSync(data).toString('utf8')), null, 2));
} catch (error) {
  console.error(`Not a save file: ${error.message}`);
}
