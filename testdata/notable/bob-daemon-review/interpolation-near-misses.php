<?php
function case0() {
$target = escapeshellarg($_GET["host"]);
exec("ping -c 4 $target", $output, $status);
}
function case1() {
$target = $_GET["host"];
$target = "localhost";
exec("ping -c 4 $target", $output, $status);
}
function case2() {
$target = $_GET["host"];
exec("ping -c 4 $other", $output, $status);
}
function case3() {
$target = $_GET['host'];
exec('ping -c 4 $target', $output, $status);
}
function case4() {
// $target = $_GET['host'];
// exec("ping -c 4 $target", $output, $status);
echo 'hello';
}
function case5() {
$host = $_GET["host"];
$client->exec("ping -c 4 $host");
}
function case6() {
$host = $_GET["host"];
if (filter_var($host, FILTER_VALIDATE_IP)) {exec("ping -c 1 $host");}
}
