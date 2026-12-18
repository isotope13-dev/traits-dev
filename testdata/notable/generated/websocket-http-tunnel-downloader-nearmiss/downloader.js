// Downloads one file over HTTP or HTTPS, chosen by the URL's scheme. No socket
// is opened and no request arrives from a remote peer.
import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';

export function download(urlText, destination) {
  const target = new URL(urlText);
  const mod = target.protocol === 'https:' ? https : http;
  return new Promise((resolve, reject) => {
    mod.get(target, (res) => {
      if (res.statusCode !== 200) {
        res.resume();
        reject(new Error('status ' + res.statusCode));
        return;
      }
      const out = fs.createWriteStream(destination);
      res.pipe(out);
      out.on('finish', resolve);
    }).on('error', reject);
  });
}
