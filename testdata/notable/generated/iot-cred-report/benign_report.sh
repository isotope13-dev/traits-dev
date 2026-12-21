#!/bin/sh
# Near-miss: telemetry report with ip parameter and /collect path, no credential pair
wget -qO- "https://metrics.example.org/collect?ip=127.0.0.1&status=ok" >/dev/null 2>&1
