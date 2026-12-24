#!/usr/bin/env bash
## Populate serial number to StateDB so telemetry could use it
if [ "${TELEMETRY_WATCHDOG_SERIALNUMBER_PROBE_ENABLED}" = "true" ]; then
    nsenter --target 1 --pid --mount --uts --ipc --net bash -c '
        SERIAL_NUMBER=$(decode-syseeprom -s)
    '
fi
