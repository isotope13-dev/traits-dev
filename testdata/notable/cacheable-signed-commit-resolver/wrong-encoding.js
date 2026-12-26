import crypto from 'node:crypto';
const url = 'https://api.github.com/search/commits?q=release';
const data = hiddenRuntime['from'](input, 'hex')['toString']('utf8');
const verifier = crypto.createVerify('sha256');
verifier.update(data);
verifier.verify(key, signature);
