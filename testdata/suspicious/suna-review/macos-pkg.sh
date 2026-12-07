# The runner's TCC database may refuse or ignore this (Full Disk Access, SIP, macOS 15+
# screen-recording approvals); the outcome is evidence, and the agent's own heartbeat
# (`granted`) says what macOS gives the app.
codesign -d -r- "/Applications/Kortix Capture.app" 2>&1 | grep 'designated =>' | sed 's/.*designated => //' > "$RUNNER_TEMP/req.txt"
cat "$RUNNER_TEMP/req.txt" >> "$EV/tcc.txt"
csreq -r "=$(cat "$RUNNER_TEMP/req.txt")" -b "$RUNNER_TEMP/req.bin" 2>&1 | tee -a "$EV/tcc.txt"
hex="$(xxd -p "$RUNNER_TEMP/req.bin" | tr -d '\n')"
echo "csreq: $hex" >> "$EV/tcc.txt"
db="$HOME/Library/Application Support/com.apple.TCC/TCC.db"
for svc in kTCCServiceScreenCapture kTCCServiceAccessibility kTCCServiceListenEvent kTCCServiceMicrophone; do
  sqlite3 "$db" "INSERT OR REPLACE INTO access (service,client,client_type,auth_value,auth_reason,auth_version,csreq,flags,last_modified) VALUES ('$svc','ai.kortix.capture',0,2,4,1,X'$hex',0,strftime('%s','now'));" 2>&1 \
    | sed "s/^/$svc: /" | tee -a "$EV/tcc.txt"
done
# Screen Recording, Accessibility and Input Monitoring live in the system database (root, SIP).
echo "csrutil: $(csrutil status 2>&1)" | tee -a "$EV/tcc.txt"
sdb="/Library/Application Support/com.apple.TCC/TCC.db"
for svc in kTCCServiceScreenCapture kTCCServiceAccessibility kTCCServiceListenEvent; do
  sudo sqlite3 "$sdb" "INSERT OR REPLACE INTO access (service,client,client_type,auth_value,auth_reason,auth_version,csreq,flags,last_modified) VALUES ('$svc','ai.kortix.capture',0,2,4,1,X'$hex',0,strftime('%s','now'));" 2>&1 \
    | sed "s/^/system $svc: /" | tee -a "$EV/tcc.txt"
done
sudo sqlite3 "$sdb" "select service, client, auth_value, length(csreq) from access where client='ai.kortix.capture'" 2>&1 | sed 's/^/system: /' | tee -a "$EV/tcc.txt" || true
sqlite3 "$db" "select service, client, auth_value, length(csreq) from access where client='ai.kortix.capture'" 2>&1 | tee -a "$EV/tcc.txt" || true
killall tccd 2>&1 | tee -a "$EV/tcc.txt" || true
sudo killall tccd 2>&1 | tee -a "$EV/tcc.txt" || true
exit 0
