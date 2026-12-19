#!/bin/bash
# Reconstructed approval-free offensive-agent startup from the Hunt.io guide.
nohup claude -p --dangerously-skip-permissions \
  --append-system-prompt-file /opt/RedTeamTasks/tactics-kb.md \
  "$(cat /opt/RedTeamTasks/target_prompt.txt)" \
  >/tmp/redteam-run.log 2>&1 &
