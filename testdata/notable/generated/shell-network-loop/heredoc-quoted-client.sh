#!/bin/sh
cat > /tmp/telemetry-helper.sh <<'HELPER'
#!/bin/sh
while true; do echo "curl -fsS https://192.0.2.50/health"; sleep 37; done
HELPER
