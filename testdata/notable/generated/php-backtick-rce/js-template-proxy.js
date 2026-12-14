const phpProxy = (p, to) => `<?php
// Blugin hosted blog: forwards ${p}/* to Blugin and returns the page.
// Needs PHP 7+ with cURL (every shared host has it). Don't edit below.
$target = '${to}';
$base   = '${p}';

$path  = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$query = parse_url($_SERVER['REQUEST_URI'], PHP_URL_QUERY);
$rest  = (string) substr($path, strlen($base));
if ($rest === '') $rest = '/';
$method = $_SERVER['REQUEST_METHOD'];
$https  = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';

$headers = [
  'X-Forwarded-For: ' . $_SERVER['REMOTE_ADDR'],
  'X-Forwarded-Host: ' . $_SERVER['HTTP_HOST'],
  'X-Forwarded-Proto: ' . ($https ? 'https' : 'http'),
  'Expect:',
];
$pass = ['HTTP_ACCEPT' => 'Accept', 'HTTP_ACCEPT_LANGUAGE' => 'Accept-Language',
  'HTTP_USER_AGENT' => 'User-Agent', 'CONTENT_TYPE' => 'Content-Type',
  'HTTP_IF_NONE_MATCH' => 'If-None-Match'];
foreach ($pass as $key => $name) {
  if (!empty($_SERVER[$key])) $headers[] = $name . ': ' . $_SERVER[$key];
}

$ch = curl_init($target . $rest . ($query ? '?' . $query : ''));
curl_setopt_array($ch, [
  CURLOPT_CUSTOMREQUEST  => $method,
  CURLOPT_NOBODY         => $method === 'HEAD',
  CURLOPT_HTTPHEADER     => $headers,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HEADER         => true,
  CURLOPT_FOLLOWLOCATION => false,
  CURLOPT_ENCODING       => '',
  CURLOPT_TIMEOUT        => 20,
]);
if (!in_array($method, ['GET', 'HEAD'], true)) {
  curl_setopt($ch, CURLOPT_POSTFIELDS, file_get_contents('php://input'));
}
$response = curl_exec($ch);
if ($response === false) {
  http_response_code(502);
  exit('The blog is temporarily unavailable. Please try again.');
}
$status = curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
$size   = curl_getinfo($ch, CURLINFO_HEADER_SIZE);
curl_close($ch);

http_response_code($status);
foreach (explode("\\r\\n", substr($response, 0, $size)) as $line) {
  if (preg_match('/^(content-type|cache-control|location|etag|last-modified|x-robots-tag|content-security-policy|link):/i', $line)) {
    header($line, false);
  }
}
echo substr($response, $size);
`;

const HTACCESS = `RewriteEngine On
RewriteRule ^index\\.php$ - [L]
RewriteRule ^ index.php [L,QSA]`;

// One entry per way of forwarding. `files` lists every file to create or
// edit (most need one), `steps` says exactly where it goes.
