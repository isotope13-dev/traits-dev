<?php
// Sanitized ping utility: the request value is escaped into a new local
// before the OS-check branch runs the command. The reassignment breaks the
// request-to-command binding, so only the capability atoms remain.
if (isset($_POST['Submit'])) {
    $target = escapeshellarg($_REQUEST['ip']);

    if (stristr(php_uname('s'), 'Windows NT')) {
        $cmd = shell_exec('ping  ' . $target);
    }
    else {
        $cmd = shell_exec('ping  -c 4 ' . $target);
    }

    $html .= "<pre>{$cmd}</pre>";
}
