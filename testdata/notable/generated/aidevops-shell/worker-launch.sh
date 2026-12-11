#!/usr/bin/env bash
# Start the queue worker in its own session and log its output.
start_worker() {
	local worker="$1"
	local runner_log="${HOME}/.cache/queue/worker.log"
	mkdir -p "${runner_log%/*}"
	if command -v setsid >/dev/null 2>&1; then
		setsid nohup "$worker" </dev/null >>"$runner_log" 2>&1 &
	else
		nohup "$worker" </dev/null >>"$runner_log" 2>&1 &
	fi
	disown 2>/dev/null || true
}
start_worker "$@"
