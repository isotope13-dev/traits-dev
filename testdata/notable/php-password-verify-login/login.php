<?php
function verify_login($user, $password, $hash) {
    if (empty($user) || empty($password)) {
        return false;
    }
    if ($hash === null || $hash === '') {
        return false;
    }
    return password_verify($password, $hash);
}
