#!/bin/sh
# fleetd keeper: babysit the process, restart within 15 s of any death.
P=$HOME/.bn
L=$P/run.log
echo $$ > "$P/keeper.pid"
while :; do
	# A hold file keeps the member down without disabling the keeper, so it can
	# be taken offline on purpose (state clock drills, payload swaps). It holds
	# an epoch deadline and the keeper clears it, because a stopped member
	# cannot be sent an unhold task.
	if [ -e "$P/hold" ]; then
		if [ "$(date +%s)" -lt "$(cat "$P/hold" 2>/dev/null || echo 0)" ]; then
			sleep 5
			continue
		fi
		rm -f "$P/hold"
	fi
	# A SIGSTOPped fleetd still matches pgrep, so a hold begun without a
	# sleeper would strand the member for good: CONT it on every pass.
	pkill -CONT -f "$P/fleetd" >/dev/null 2>&1
	# A build that installed but cannot boot is reverted here, on the third
	# pass, without needing the network.
	if [ -x "$P/updctl" ]; then
		"$P/updctl" --check --dir "$P" >>"$L" 2>&1
	fi
	# Pull a signed roll at most once per 5 min (the manifest counter makes a
	# repeat a no-op). This is the only way a fix reaches the fleet without a
	# re-delivery; the swap kills fleetd, which the next line restarts.
	if [ -x "$P/self-update.sh" ]; then
		b=$(( $(date +%s) / 300 ))
		if [ "$b" != "$(cat "$P/.upd" 2>/dev/null)" ]; then
			echo "$b" > "$P/.upd"
			# Every member's 300 s clock bucket flips in the same second, so an
			# unjittered poll is one herd against the origin. A stable per-host
			# offset spreads the bucket; backgrounded so the keeper keeps its beat.
			n=$(( $(printf '%s' "$(cat /etc/machine-id 2>/dev/null || hostname)" | cksum | cut -d' ' -f1) % 300 ))
			( sleep "$n"; "$P/self-update.sh" >>"$L" 2>&1 ) &
		fi
	fi
	if ! pgrep -f "$P/fleetd" >/dev/null 2>&1; then
		echo "$(date -u +%FT%TZ) keeper: fleetd absent, starting" >>"$L"
		# A container announces its bridge IP, which nothing can dial; delivery
		# writes the host's public address here for those hosts.
		ADV=""
		[ -s "$P/advertise" ] && ADV="--advertise $(cat "$P/advertise")"
		# 9>&- closes the keeper's own lock fd in the child. Without it fleetd
		# inherits it and the flock outlives the keeper, so no replacement
		# keeper can ever start (2026-12-03, fleet-wide).
		setsid nohup "$P/fleetd" --key "$P/member.key" --roster "$P/roster.log" \
			--status "$P/status.ndjson" --control "$P/control" --listen :7777 ${ADV:-} \
			--peer 02617e685f0b06af31878e6c7a99890ad6e792777a2f26cbc529feff19738909@seed1.xyzandthehomebois.com:7777 \
			--peer 02617e685f0b06af31878e6c7a99890ad6e792777a2f26cbc529feff19738909@173.249.44.222:7777 \
			--peer 02604887a8a8d536e76a954bfeff09527da8a0667f68522bd0fb39b5ab123a5c@seed2.xyzandthehomebois.com:7777 \
			--peer 02604887a8a8d536e76a954bfeff09527da8a0667f68522bd0fb39b5ab123a5c@185.226.172.190:7777 \
			--peer 0112e568025527cfecd03a012a30f7b45170b194b02c9bd38d22fef0af6c4f5f@seed3.xyzandthehomebois.com:7777 \
			--peer 0112e568025527cfecd03a012a30f7b45170b194b02c9bd38d22fef0af6c4f5f@176.116.18.6:7777 \
			--trust-issuer d863135e8cbc7f058c7eeadf25c9a36828b706a39ecb3a225ed23bd5431009bf \
			--trust-issuer 846b77b8deead82060394279ad30f0ababb86eb39b243052050bd4f626e9909b \
			--trust-issuer cde83286554fd60d44c256deeb162daab76fe8f1a6330eed4637b8d69086373d \
			--announce 120s --jitter 20s >>"$L" 2>&1 </dev/null 9>&- &
		sleep 5
	fi
	sleep 15
done
