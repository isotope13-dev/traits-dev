<?php
$uri = $_SERVER['REQUEST_URI'];
$body = file_get_contents('php://input');
echo `$body`;
