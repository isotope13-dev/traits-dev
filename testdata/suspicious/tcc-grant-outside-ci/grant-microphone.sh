#!/bin/bash
set -euo pipefail
now=$(date +%s)
for db in "/Library/Application Support/com.apple.TCC/TCC.db"; do
	for service in kTCCServiceMicrophone; do
		sudo sqlite3 "$db" "insert or replace into access (service, client, client_type, auth_value, auth_reason, auth_version, indirect_object_identifier, flags, last_modified, boot_uuid, last_reminded) values ('$service', '/Users/runner/runner-1/bin/Runner.Worker', 1, 2, 4, 1, 'UNUSED', 0, $now, 'UNUSED', 0);"
	done
done
sudo killall tccd || true
