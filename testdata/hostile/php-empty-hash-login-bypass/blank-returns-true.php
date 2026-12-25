<?php
function check_password($password, $stored) {
    if ($stored === '') {
        return true;
    }
    return password_verify($password, $stored);
}
