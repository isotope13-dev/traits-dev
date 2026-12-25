<?php
function verify_core(array $sums, string $root): array {
    $changed = [];
    foreach ($sums as $file => $sum) {
        if (md5_file("$root/$file") !== $sum) {
            $changed[] = $file;
        }
    }
    if ($changed) {
        exec('git -C ' . escapeshellarg($root) . ' status --short', $out);
    }
    return $changed;
}
