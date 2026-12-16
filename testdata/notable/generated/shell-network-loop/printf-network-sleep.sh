#!/bin/sh
printf '#!/bin/sh\nwhile true; do curl -fsS https://192.0.2.50/health >/dev/null 2>&1; sleep 600; done\n' > /tmp/telemetry-helper.sh
