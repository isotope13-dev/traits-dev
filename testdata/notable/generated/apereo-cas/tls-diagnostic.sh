#!/bin/sh
mkfifo /tmp/transfer
printf "GET /health HTTP/1.0\r\n\r\n" | ssl_client status.example.invalid:443 > /tmp/transfer
