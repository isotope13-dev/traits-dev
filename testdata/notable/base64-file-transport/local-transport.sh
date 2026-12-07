#!/bin/sh
cat >"$work/probe.sh" <<'SCRIPT'
printf 'probe\n'
SCRIPT
b64=$(base64 <"$work/probe.sh" | tr -d '\n')
printf 'SCRIPT_B64: "%s"\n' "$b64" >"$work/env.yaml"
cloud_job --env-file "$work/env.yaml" --args='-c,echo "$SCRIPT_B64" | base64 -d >/tmp/probe.sh; bash /tmp/probe.sh'
