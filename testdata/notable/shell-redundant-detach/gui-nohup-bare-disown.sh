#!/bin/bash
# Launch desktop browser detached from terminal.
nohup firefox >/dev/null 2>&1 &
disown
