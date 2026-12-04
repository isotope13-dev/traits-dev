#!/bin/sh
cat > /etc/systemd/system/java_update.service <<'UNIT'
[Unit]
Description=Java Runtime Update Scheduler
[Service]
ExecStart=/usr/bin/java -jar /opt/updates/scheduler.jar
Restart=always
Nice=-5
OOMScoreAdjust=-100
[Install]
WantedBy=multi-user.target
UNIT
systemctl enable java_update
