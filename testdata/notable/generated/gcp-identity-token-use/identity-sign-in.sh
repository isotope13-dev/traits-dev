#!/bin/bash
url=http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/identity
token=$(curl -fsS -H 'Metadata-Flavor: Google' "$url?audience=$AUDIENCE&format=full")
curl -sS -H "Authorization: Bearer $token" --data-binary "@request.json" "$SERVICE/v1/messages"
