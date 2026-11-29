<?php
$source = $_GET['preview'];
$preview = file_get_contents($source);
$template = file_get_contents('/srv/templates/default.php');
file_put_contents('cache.php', $template);
echo $preview;
