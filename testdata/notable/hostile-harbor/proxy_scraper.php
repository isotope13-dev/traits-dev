<?php
// Legitimate web price-monitoring scraper using Proxy-Seller residential proxies
$ch = curl_init("https://shop.example.org/api/catalog");
curl_setopt($ch, CURLOPT_PROXY, "res.proxy-seller.com:10000");
curl_setopt($ch, CURLOPT_PROXYUSERPWD, "acct1_c_US_city_austin_s_4411_ttl_10m:token");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$body = curl_exec($ch);
echo $body;
?>
