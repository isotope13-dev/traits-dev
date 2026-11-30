<?php
class Generator {
    public function render(string $vendorDir, string $contents): string {
        $header = "    'install_path' => __DIR__ . '/..',\n";
        return str_replace('=> __DIR__ . \'', '=> ' . var_export($vendorDir, true) . ' . \'', $header . $contents);
    }
}
