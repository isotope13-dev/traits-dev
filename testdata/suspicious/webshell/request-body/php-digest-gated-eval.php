<?php
$expected = 'd41d8cd98f00b204e9800998ecf8427e';
$code = 'echo 1;';
if (md5($code) === $expected) {
    eval($code);
}
