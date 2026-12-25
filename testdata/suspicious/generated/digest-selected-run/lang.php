<?php
function load_lang(string $dir, string $seal): array {
    foreach (scandir($dir) as $name) {
        $file = "$dir/$name";
        if (is_file($file) && md5_file($file) === $seal) {
            include $file;
        }
    }
    return $GLOBALS['lang'] ?? [];
}
