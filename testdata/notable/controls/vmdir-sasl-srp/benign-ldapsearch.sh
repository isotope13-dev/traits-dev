#!/usr/bin/env bash
set -euo pipefail
HOST="${1:?usage: $0 host}"
ldapsearch -H "ldaps://$HOST" -Y SRP -b "" -s base namingContexts
