#!/bin/bash
# Near miss: -k on a plain http:// loopback target disables no TLS.
curl -s -k -XPOST "http://localhost:8081/callback/in" --data-binary "@${1}"
