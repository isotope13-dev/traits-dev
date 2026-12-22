#!/bin/sh
rm -f /tmp/pan-clone.exit && setsid nohup sh -c "git clone https://example.invalid/repo /workspace > /tmp/pan-clone.log 2>&1; echo \$? > /tmp/pan-clone.exit" > /dev/null 2>&1 < /dev/null &
