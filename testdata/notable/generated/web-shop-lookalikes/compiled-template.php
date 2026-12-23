<?php
$tmp = tempnam(sys_get_temp_dir(), 'tpl'); file_put_contents($tmp, $compiled); ob_start(); include $tmp; unlink($tmp); return ob_get_clean();
