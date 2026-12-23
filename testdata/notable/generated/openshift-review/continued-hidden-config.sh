#!/bin/sh
jq '.auths |= . + $a' \
 /tmp/.dockerconfigjson > /tmp/.dockerconfigjson.new
curl -L https://github.com/mikefarah/yq/releases/latest/download/yq_linux_amd64 -o /tmp/yq
chmod +x /tmp/yq
/tmp/yq '.items[]'
