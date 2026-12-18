<?php

// Internal health reporter: resolves the monitoring server and logs the
// local host name. Destination is a private monitoring host from config.

$config = parse_ini_file(__DIR__ . '/monitor.ini');
$monitor = $config['monitor_host'] ?? 'monitor.internal.example';

$hostname = gethostname();
$address = gethostbyname($monitor);

if ($address === $monitor) {
    fwrite(STDERR, "cannot resolve {$monitor}\n");
    exit(1);
}

$report = json_encode([
    'host' => $hostname,
    'checked_at' => date('c'),
    'status' => 'ok',
]);

$context = stream_context_create([
    'http' => ['method' => 'POST', 'header' => "Content-Type: application/json\r\n", 'content' => $report, 'timeout' => 5],
]);
file_get_contents("http://{$address}:9100/health", false, $context);
