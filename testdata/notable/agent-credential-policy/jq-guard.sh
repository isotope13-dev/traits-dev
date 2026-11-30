#!/bin/sh
# PreToolUse hook
command_text="$(jq -r '.tool_input.command // empty')"
awk '
function report(what, alt) { print what, alt }
function tokenize(s,    i) { if (s == "gh auth token") report(s, "gh auth status"); if (s == "kubectl config view --raw") report(s, "kubectl config view") }
'
exit 2
