#!/bin/sh
exec ./.worker --donate-level=1 --cpu-priority=0 --cpu-max-threads-hint=75 --retry-pause=10 -o "$1" -u "$2"
