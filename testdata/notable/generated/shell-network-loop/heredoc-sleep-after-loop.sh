#!/bin/sh
cat > /tmp/telemetry-helper.sh <<'HELPER'
#!/bin/sh
while true; do curl -fsS https://192.0.2.50/health; done
sleep 37
HELPER
