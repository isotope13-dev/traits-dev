#!/bin/sh
payload=/tmp/.netscaler_update
install -m 700 /dev/null "$payload"
echo 'sleep 86400' >"$payload"
printf '%s\n' "\"$payload\" &" | tee -a /netscaler/nsstartpe.sh >/dev/null