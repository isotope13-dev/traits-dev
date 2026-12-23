<?php
foreach (['zen.spamhaus.org', 'bl.spamcop.net'] as $bl) { if (checkdnsrr($reversed . '.' . $bl, 'A')) { $listed[] = $bl; } } error_log(php_uname('n') . ' ' . implode(',', $listed));
