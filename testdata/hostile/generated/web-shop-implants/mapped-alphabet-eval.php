<?php
$m = array('q'=>'Z','w'=>'X','e'=>'h','r'=>'v');
$s = 'qwerqwer';
$o = '';
foreach (str_split($s) as $c) { $o .= array_key_exists($c, $m) ? $m[$c] : $c; }
eval(base64_decode($o));
