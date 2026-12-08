#!/bin/sh
curl -fsSL https://downloads.example.com/status.json -o /var/cache/app/status.json 2> /tmp/.curl.log
curl -fsSL https://downloads.example.com/release.txt > /tmp/.release.txt
