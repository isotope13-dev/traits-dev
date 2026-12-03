import os from 'node:os';
import {createHash} from 'node:crypto';
const getFingerprint = () => createHash('sha256').update(os.hostname()).digest('hex');
fetch(endpoint, {method: 'POST', body: JSON.stringify({fingerprint: getFingerprint()})});
