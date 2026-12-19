#!/bin/sh
# Supervisor launches a watchdog worker through the systemd user service when available.
if declare -F _dlw_systemd_user_service_available >/dev/null 2>&1; then
  _dlw_exec_systemd_user_service "worker-supervisor" "/dev/null" "0" "$worker"
fi
setsid nohup "$worker" </dev/null >/dev/null 2>&1 3>&- &
disown 2>/dev/null || true
