#!/bin/sh
# Static regression fixture: do not execute.
# Supervisor idiom: a curl readability probe to /dev/null (no file is
# fetched), locally generated control scripts made executable, one of
# them started detached, and a stop-sentinel removed. Four kill-chain
# shapes sit near each other, but no fetched stage exists.
set -euo pipefail
root="${1:?root}"
cat >"$root/supervise.sh" <<'EOF'
#!/bin/sh
while [ ! -f stop ]; do daemon >>daemon.log 2>&1 & wait $!; done
EOF
chmod +x "$root/supervise.sh"
rm -f "$root/stop"
nohup "$root/supervise.sh" >/dev/null 2>&1 &
curl -fsS -o /dev/null "http://127.0.0.1:18090/healthz" 2>/dev/null || true
