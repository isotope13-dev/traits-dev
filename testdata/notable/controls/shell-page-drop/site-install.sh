#!/bin/sh
# Installs one page of a public tool from its named host and checks its health.
WEB=/var/www/html
curl -fsSL https://downloads.example.org/adminer-4.php -o "$WEB/adminer.php"
find "$WEB" -name "*.php" -newer /tmp/stamp
curl -s "https://127.0.0.1/adminer.php?cmd=identify"
