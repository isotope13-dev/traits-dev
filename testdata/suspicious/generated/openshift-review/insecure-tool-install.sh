#!/bin/sh
curl -k -L -o yq https://github.com/mikefarah/yq/releases/latest/download/yq_linux_amd64
chmod +x ./yq
./yq eval '.items[]' input.yaml
