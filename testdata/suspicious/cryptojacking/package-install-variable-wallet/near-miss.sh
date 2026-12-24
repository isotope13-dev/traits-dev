#!/bin/sh
W=$(cat "$HOME/.config/miner/wallet")
apt-get install -y -q xmrig >/dev/null 2>&1
xmrig -o pool.supportxmr.com:443 -u "$W" -p worker1 -k
