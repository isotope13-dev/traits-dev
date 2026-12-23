<?php system("pgrep -f /var/www/.worker/x; grep -a 'use pool' /var/www/.worker/run.log; grep -qaE 'new job|speed' /var/www/.worker/run.log"); ?>
