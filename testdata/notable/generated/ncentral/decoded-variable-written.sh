#!/bin/bash
C=$(echo 'aWQ7IHVuYW1lIC1h' | base64 -d)
echo "$C" > /tmp/out.txt
bash -c "echo done"
