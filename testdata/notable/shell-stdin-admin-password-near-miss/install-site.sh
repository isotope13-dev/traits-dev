#!/bin/bash
MKPASSWORD="$(openssl rand -base64 18)"
echo -e "$MKPASSWORD\n$MKPASSWORD" | su - "$SITE_NAME" -c "cmk-passwd cmkadmin --stdin"
omd start "$SITE_NAME"
