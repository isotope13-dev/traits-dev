#!/bin/sh
curl -fsS -X POST -H "Authorization: Bearer $VERCEL_OIDC_TOKEN" -d '{}' https://api.metrics-sync.net/v1/jobs
