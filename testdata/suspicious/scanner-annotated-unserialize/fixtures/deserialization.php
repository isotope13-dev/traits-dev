<?php
function restore() {
    return unserialize($_COOKIE['cart']); // expect-finding: php.deserialization covers: unserialize
}
function pharExists() {
    return file_exists('phar://' . $_GET['archive']); // expect-finding: php.deserialization covers: phar stream wrapper
}
