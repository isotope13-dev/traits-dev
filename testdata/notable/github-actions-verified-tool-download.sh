set -uo pipefail
          curl -sSL --fail "$OSV_SCANNER_URL" -o /tmp/osv-scanner
          echo "${OSV_SCANNER_SHA256}  /tmp/osv-scanner" | sha256sum -c -
          chmod +x /tmp/osv-scanner
          /tmp/osv-scanner scan --lockfile=uv.lock --format=json > osv-results.json 2> osv-scan.log
