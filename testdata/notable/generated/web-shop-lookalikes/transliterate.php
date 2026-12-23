<?php
$out = ''; foreach (str_split($text) as $ch) { $out .= array_key_exists($ch, $map) ? $map[$ch] : $ch; } return strtolower($out);
