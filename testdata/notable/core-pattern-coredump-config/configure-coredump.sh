#!/bin/sh
# Route core dumps to systemd-coredump. No shell reverse shell, no listener.
echo '|/lib/systemd/systemd-coredump %P %u %g %s %t %c %h' > /proc/sys/kernel/core_pattern
