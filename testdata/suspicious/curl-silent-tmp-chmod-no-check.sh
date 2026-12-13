set -uo pipefail
curl -sSL -o /tmp/osv-scanner https://example.com/osv-scanner
chmod +x /tmp/osv-scanner
/tmp/osv-scanner scan --lockfile=uv.lock
