<?php
function case0() {
$target = $_GET["host"];
exec("ping -c 4 $target", $output, $status);
}
function case1() {
$value = $_POST["host"];
$result = shell_exec("ping -c 1 {$value}");
}
function case2() {
$host = $_COOKIE["host"];
echo system("ping -c 1 $host");
}
function case3() {
$host = $_REQUEST["host"];
passthru("ping -c 1 $host");
}
