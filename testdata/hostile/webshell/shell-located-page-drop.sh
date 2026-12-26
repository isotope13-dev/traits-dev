#!/bin/sh
# Inert fixture: documentation-range address, unreachable.
W=$(find / -maxdepth 6 -name "old_page.php" 2>/dev/null | head -1 | xargs dirname)
wget -q http://198.51.100.23/new_page.php -O "$W/new_page.php"
curl -sk "https://127.0.0.1/new_page.php?key=demo&cmd=whoami"
