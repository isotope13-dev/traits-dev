#!/bin/sh
# Control: probe markers quoted in a comment are not a webshell client.
# :OSPROBE_%OS%:END __CSAI_PROBE__
curl -s -A "CyberStrikeAI-WebShell/1.0" "$SERVER/health"
