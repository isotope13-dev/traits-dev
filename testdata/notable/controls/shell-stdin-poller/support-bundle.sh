#!/bin/sh
# Uploads a support bundle, and runs a locally built command through sh.
BASE="https://support.example.com"
OUT=/tmp/support_report
{ id; hostname; uname -a; ls -l /etc/ssh; } > "$OUT" 2>&1
VERSION=$(curl -s "$BASE/version")
echo "latest is $VERSION"
CMD="make -C build check"
echo "$CMD" | sh > "$OUT.log" 2>&1
cat > "$UNIT" <<EOS
exec /usr/local/bin/agent
EOS
setsid /usr/local/bin/agent </dev/null >/dev/null 2>&1 &
echo "done"; cat /etc/motd 2>&1; cat /home/demo/.ssh/authorized_keys 2>&1 | wc -l
