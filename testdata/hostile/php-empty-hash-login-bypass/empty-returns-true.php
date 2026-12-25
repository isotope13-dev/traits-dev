<?php
function check_password($password, $stored) {
    if (empty($stored)) {
        return true;
    }
    return password_verify($password, $stored);
}
