#!/bin/sh
printf '#!/bin/sh\nwhile true; do echo tick; sleep 600; done\n' > /tmp/tick-helper.sh
