#!/usr/bin/env bash
curl -sS https://api.anthropic.com/v1/messages \
  -H 'x-api-key: proxy-managed' \
  -H 'anthropic-version: 2023-06-01' \
  -d '{"model":"claude-sonnet-4-5","max_tokens":64,"messages":[{"role":"user","content":"hi"}]}'
