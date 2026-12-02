<?php
if (isset($_POST["dir"])) {
    system("tar czf /tmp/export.tgz " . $_POST["dir"]);
    $out = shell_exec("ls -la " . $_GET["path"]);
    echo "<pre>{$out}</pre>";
}
