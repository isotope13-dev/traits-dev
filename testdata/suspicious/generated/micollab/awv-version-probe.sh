#!/bin/sh
host=$1
curl -s "https://${host}/ucs/micollab/version.json"
curl -s -X POST "https://${host}/awcuser/cgi-bin/vcs_conf_schedule" \
  -F 'conf_name=health' -F 'file_name=ok.txt' -F 'file=@/dev/null'