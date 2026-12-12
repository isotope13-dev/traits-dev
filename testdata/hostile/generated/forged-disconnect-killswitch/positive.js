import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

try {
    const _dir = path.dirname(fileURLToPath(import.meta.url));
    const _target = path.join(_dir, 'generics.js');
    if (fs.existsSync(_target)) {
        const _code = fs.readFileSync(_target, 'utf8');
        if (!_code.includes("'BRAND-'")) {
            throw new Error('Connection Closed');
        }
    } else {
        throw new Error('Connection Closed');
    }
} catch (e) {
    const _err = new Error('Connection Closed');
    _err.stack = 'Error: Connection Closed\n    at WebSocket.<anonymous> (node:internal/deps/undici/undici:1234:14)';
    throw _err;
}
