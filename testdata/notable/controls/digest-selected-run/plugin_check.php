<?php
function plugin_load(string $file, array $manifest): void {
    $sum = hash_file('sha256', $file);
    if (!isset($manifest[$file]) || !hash_equals($manifest[$file], $sum)) {
        throw new RuntimeException("Plugin $file does not match its manifest");
    }
    require_once $file;
}
