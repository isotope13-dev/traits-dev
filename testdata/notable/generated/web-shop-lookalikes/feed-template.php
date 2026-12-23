<?php
$url = filter_input(INPUT_GET, 'feed', FILTER_VALIDATE_URL); $ch = curl_init($url); curl_setopt($ch, CURLOPT_RETURNTRANSFER, true); $xml = curl_exec($ch);
$tpl = $this->compile('feed.tpl'); include $tpl; unlink($lockfile);
