<?php

$rules = [
    'env' => [
        'detects' => larafire_t('Vulnerability scanners probing dotenv files.'),
        'examples' => ['GET /.env', 'GET /config/.env'],
        'risk' => larafire_t('Very low (unless your app serves one of these paths).'),
    ],
    'lfi' => [
        'detects' => larafire_t('Local file inclusion and path traversal.'),
        'examples' => ['?page=php://filter/convert.base64-encode/resource=index'],
        'risk' => larafire_t('Very low.'),
    ],
    'sqli' => [
        'detects' => larafire_t('SQL injection in query strings.'),
        'examples' => ["username=admin'--"],
        'risk' => larafire_t('Low.'),
    ],
];
