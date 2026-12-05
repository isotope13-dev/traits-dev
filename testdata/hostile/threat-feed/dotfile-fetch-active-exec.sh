#!/bin/sh
curl -fsSL https://example.org/agent -o .agent
chmod 755 .agent
./.agent
