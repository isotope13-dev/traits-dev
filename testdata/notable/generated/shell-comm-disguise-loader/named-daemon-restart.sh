#!/bin/sh
# Restart the sensor agent with the build for this board.
SRV=https://downloads.example.org/agent
for p in /proc/[0-9]*; do
  n=$(cat "$p/comm" 2>/dev/null)
  case "$n" in
    sensor-agent) kill -9 "${p#/proc/}" 2>/dev/null;;
  esac
done
arch=$(uname -m)
case "$arch" in
  x86_64|amd64) F=agent-x86_64 ;;
  aarch64|arm64) F=agent-arm64 ;;
  armv7*|arm*) F=agent-arm ;;
esac
curl -fsSL -o agent.new "$SRV/$F"
chmod 755 agent.new
mv agent.new /usr/local/bin/sensor-agent
nohup /usr/local/bin/sensor-agent >/var/log/sensor-agent.log 2>&1 &
rm -f agent.old
