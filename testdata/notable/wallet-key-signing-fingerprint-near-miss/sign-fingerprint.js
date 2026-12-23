'use strict';
// Signing helper: keeps its own keypair under the project, prints the public
// key fingerprint. The private key is only read to sign, never enumerated.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const KEYS_DIR = path.join(ROOT, '.keys');
const PUBLIC_KEY_PATH = path.join(ROOT, 'keys', 'public.pem');
const PRIVATE_KEY_PATH = path.join(KEYS_DIR, 'private.pem');

function usage() {
  console.log('  generate-keypair   Generate a keypair (.keys/ is gitignored)');
  console.log('  show-pubkey        Print the public key');
}

function fingerprint() {
  if (!fs.existsSync(PRIVATE_KEY_PATH)) {
    console.error('[sign] Private key already exists at .keys/private.pem');
    process.exit(1);
  }
  const pem = fs.readFileSync(PUBLIC_KEY_PATH, 'utf8');
  const der = Buffer.from(pem.replace(/-----[^-]+-----|\s/g, ''), 'base64');
  console.log('Public key: keys/public.pem');
  return 'SHA3-512:' + crypto.createHash('sha3-512').update(der).digest('base64');
}

module.exports = { usage, fingerprint };
