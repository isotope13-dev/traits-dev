const cp = require('node:child_process');
const path = require('node:path');
const program = path.join(root, 'image.png');
cp.spawn(program);
