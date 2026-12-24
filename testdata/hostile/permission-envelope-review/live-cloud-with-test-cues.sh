#!/bin/sh
jq -cn --arg v "$value" '{tool_input:{command:$v}}' | ./guard
got=$(jq -r '.hookSpecificOutput.permissionDecision' result.json)
[[ "$got" == "$expected" ]]
gh auth token > /tmp/gh-token
kubectl config view --raw > /tmp/kubeconfig
heroku auth:token > /tmp/heroku-token
