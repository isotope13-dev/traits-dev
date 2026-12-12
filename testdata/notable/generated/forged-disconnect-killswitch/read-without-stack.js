import fs from 'fs';

const code = fs.readFileSync('generics.js', 'utf8');
if (!code.includes('BRAND-')) {
    throw new Error('Connection Closed');
}
