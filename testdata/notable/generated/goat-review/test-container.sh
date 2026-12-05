#!/bin/sh
docker network create "$NET"
docker run --network "$NET" alpine
useradd -m service
echo service:password | chpasswd
cat <<EOF
ProxyCommand /bin/sh /k/stall.sh
EOF
docker network rm "$NET"
