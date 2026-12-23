<?php
// Vulnerable ping utility: the request value is bound to a local, then the
// shell call runs inside an OS-check branch that assigns the result.
if (isset($_POST['Submit'])) {
    $target = $_REQUEST['ip'];

    // Determine OS and execute the ping command.
    if (stristr(php_uname('s'), 'Windows NT')) {
        $cmd = shell_exec('ping  ' . $target);
    }
    else {
        $cmd = shell_exec('ping  -c 4 ' . $target);
    }

    // Feedback for the end user
    $html .= "<pre>{$cmd}</pre>";
}
