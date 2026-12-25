import { createHash } from 'node:crypto';
export const stamp = createHash('sha256').update(String(Date.now())).digest('hex');
