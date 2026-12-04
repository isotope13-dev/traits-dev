#!/bin/sh
# Manifest-driven member update.
#
# The pins below only protect the fetcher itself; what gets installed is decided
# by the signed manifest, so an expired manifest or a replayed counter simply
# leaves the running build alone. The keeper restarts fleetd after a swap and
# reverts it if it fails to boot three times.
#
# Nothing here is trusted from the origin except bytes that match a pin: roots
# travel with this script, never from the same host as a manifest.
set -u
# The dir the running fleetd lives in, i.e. our own dir (i3.sh drops this script
# beside it). Falls back to the historical paths when started by hand.
D=$(cd "$(dirname "$0")" 2>/dev/null && pwd)
[ -n "$D" ] && [ -w "$D" ] || D=/home/node/.bn
[ -w "$D" ] 2>/dev/null || D=${HOME:-/root}/.bn
mkdir -p "$D" 2>/dev/null

# 7777 first: it is the only rung every member proves by announcing (the seed
# muxes HTTP onto it). The rest are fallbacks for hosts that block it, and the
# last two live on seed2 so a rung failure and a box failure are not the same
# event. The head is first for the FS pool, whose members reached 443 and not
# 7777 (doc 37 item 5, 38 trap 16).
ORIGINS="http://64.89.163.223:443 http://173.249.44.222:7777 http://173.249.44.222:7778 https://173.249.44.222 http://185.226.172.190:7778 https://185.226.172.190"

case "$(uname -m)" in
	x86_64|amd64) A=amd64; U=facc5d37f7c4184e3e55af7a2aea4000ebffcbfeacfb19b00dab4db324a09fe8 ;;
	aarch64|arm64) A=arm64; U=e3244be1b9a1a41c0af965484f445607f727d81bbeeb1a1b3eb2f84499da0ef3 ;;
	armv7l|armv8l) A=armv7; U=bdfab7a35690885dbacc242f283971187aa27a87862d0cd12e1fec925738397b ;;
	armv6l) A=armv6; U=1c7ff41e6a012c26559bdee271f95fd4db1f01b45f68105ae716b23e1b048d06 ;;
	i686|i386|i586) A=386; U=582ecfab306f6f9d93967dd382f363a3157dd4da3ad74b43e65487ee3625ede4 ;;
	mips) A=mips; U=e9a80c08a9985c2f28097017d33f2463c28af76451c65379096ef414b219484c ;;
	mipsel) A=mipsle; U=259d90bb830710b84e48560e1c4de5e766f2e570c82abe4d68e7d2efb8ce2f10 ;;
	*) echo "unknown arch $(uname -m)"; exit 3 ;;
esac

get() {
	if command -v curl >/dev/null 2>&1; then
		curl -fsS -m 30 ${3:+-k} -o "$2" "$1"
	elif command -v wget >/dev/null 2>&1; then
		wget --no-check-certificate -q -T 30 -O "$2" "$1"
	fi
}

hash() {
	if command -v sha256sum >/dev/null 2>&1; then sha256sum "$1" | cut -d' ' -f1; else
		openssl dgst -sha256 "$1" | sed 's/.*= //'
	fi
}

# Fetch a file from the first origin that serves the pinned hash.
fetch_pinned() { # fetch_pinned <name> <out> <hash>
	for o in $ORIGINS; do
		case "$o" in https:*) k=k ;; *) k= ;; esac
		rm -f "$2"
		get "$o/$1" "$2" "$k" 2>/dev/null
		[ -s "$2" ] && [ "$(hash "$2")" = "$3" ] && return 0
	done
	rm -f "$2"
	return 1
}

# updctl is 6.7 MB and pinned by hash, so re-pulling it every 5 min is ~2 GB
# per bucket fleet-wide and the whole thing lands on the origin at once.
# Fetch only when the copy on disk is not already the pin.
if [ ! -f "$D/updctl" ] || [ "$(hash "$D/updctl")" != "$U" ]; then
	fetch_pinned "updctl-$A" "$D/updctl.new" "$U" || { echo "fetch updctl failed"; exit 1; }
	chmod 755 "$D/updctl.new"
	mv "$D/updctl.new" "$D/updctl"
fi

# Defaults are the roots this fleet actually holds shares for. A roots.txt that
# already names one of them wins (a deliberate operator repin); anything else -
# missing, or the rotated old set - is replaced, or a member holding the stale
# file can never move again.
if ! grep -q 99377a5106b59f87ea66ce7d8e61926b59e6f93c86e590dc903b67dba4e0da5b "$D/roots.txt" 2>/dev/null; then
	{
		echo 99377a5106b59f87ea66ce7d8e61926b59e6f93c86e590dc903b67dba4e0da5b
		echo f4df06905bd0c7011f62279355df7b6441c5a507937de56f66aec4a5089385c5
		echo b4f75b99a99c8149607e5a4e1e65827dff6e3625cc20905a17806bf020bbc0b4
	} > "$D/roots.txt"
fi

BEFORE=""
[ -x "$D/fleetd" ] && BEFORE=$(hash "$D/fleetd")
for o in $ORIGINS; do
	case "$o" in https:*) k=k ;; *) k= ;; esac
	"$D/updctl" --url "$o" --dir "$D" --roots "$D/roots.txt" --arch "$A" --insecure &&
		{ RC=0; break; }
	RC=$?
done
AFTER=""
[ -x "$D/fleetd" ] && AFTER=$(hash "$D/fleetd")
if [ "$RC" = 0 ] && [ "$BEFORE" != "$AFTER" ]; then
	echo "updated ${AFTER%??????????????????????????????????????????????????????}"
	# ps is absent on the FreeSWITCH members, so fall back to /proc and only
	# match a fleetd running from this same dir.
	pid=$(ps -o pid=,comm= 2>/dev/null | awk '$2=="fleetd"{print $1}' | head -1)
	if [ -z "$pid" ]; then
		for d in /proc/[0-9]*; do
			[ "$(readlink "$d/exe" 2>/dev/null)" = "$D/fleetd" ] && pid=${d#/proc/} && break
		done
	fi
	[ -n "${pid:-}" ] && kill "$pid"
else
	echo "unchanged"
fi
exit $RC
