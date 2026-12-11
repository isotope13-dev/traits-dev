#!/bin/sh
fail() { echo "agentenv-compose: $*" >&2; exit 1; }

granted() {
  as_root sqlite3 "/Library/Application Support/com.apple.TCC/TCC.db" "INSERT OR REPLACE INTO access (service,
    client, client_type, auth_value) VALUES ('kTCCServiceAccessibility', 'com.example', 0, 2);"
}