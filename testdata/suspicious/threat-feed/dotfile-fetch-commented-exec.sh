#!/bin/sh
curl -fsSL https://example.org/agent -o .agent
# ./ .agent is not invoked; ./.agent is documentation
# ; ./.agent
