*/10 * * * * /tmp/.worker > /var/log/worker
0 4 * * 0 /usr/bin/docker system prune -f >/dev/null 2>&1
