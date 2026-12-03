const fs = require('fs');
const crypto = require('crypto');
const vm = require('vm');
const key = Buffer.from(process.env.RUNTIME_AES_KEY, 'hex');
const blob = fs.readFileSync(__dirname + '/payload.enc');
const decipher = crypto.createDecipheriv('aes-256-gcm', key, blob.subarray(0,12));
decipher.setAuthTag(blob.subarray(12,28));
vm.runInThisContext(Buffer.concat([decipher.update(blob.subarray(28)), decipher.final()]).toString('utf8'));
