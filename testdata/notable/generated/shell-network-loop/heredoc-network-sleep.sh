#!/bin/sh
cat > /tmp/telemetry-helper.sh <<'HELPER'
#!/bin/sh
while true;
do wget -q https://192.0.2.50/health >/dev/null;
sleep 37;
done
HELPER
