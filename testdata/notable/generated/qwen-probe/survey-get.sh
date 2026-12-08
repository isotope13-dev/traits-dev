
ls -la /tmp 2>/dev/null; echo "---"; which curl wget python3 jq; echo "---"; cat /etc/resolv.conf 2>/dev/null | head; echo "---"; curl -s -m 10 -o /tmp/put_probe https://192.0.2.45/probe -w "HTTP:%{http_code}\n" 2>&1 | tail -3
