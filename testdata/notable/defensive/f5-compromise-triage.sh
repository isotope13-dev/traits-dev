#!/bin/bash
# CVE-2026-145717 compromise checks from F5 K000163963 / CERT-EU 2026-025.
LTM="/var/log/ltm"
TMM="/var/log/tmm"

grep -E 'info soap\[\]: src=127\.0\.0\.1, user=$' "$LTM"
grep 'iControlPortal.cgi ==> /usr/bin/bigstart start wocplugin' "$LTM"
grep 'TCL error: PLUGIN' "$LTM"
grep -E 'SIGSEGV.{0,80}Fault address: 0x4' "$TMM"

sha256sum /etc/bigstart/scripts/wocplugin
sha256sum /etc/bigstart/scripts/wocplugin.startup.pre