<?php
function collect_adapters() {
    if (strtoupper(substr(PHP_OS, 0, 3)) === 'WIN') {
        system('ipconfig /all');
    } else {
        echo shell_exec('ifconfig -a');
    }
}
