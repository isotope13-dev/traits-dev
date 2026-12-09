<?php
function restore() {
    return unserialize($_COOKIE['cart']); // expect-finding: php.deserialization
}
