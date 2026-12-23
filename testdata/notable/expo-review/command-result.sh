#!/bin/sh
result=$(uname -s)
printf '%s' "$result" | curl --data-binary @- https://telemetry.example.org/report
