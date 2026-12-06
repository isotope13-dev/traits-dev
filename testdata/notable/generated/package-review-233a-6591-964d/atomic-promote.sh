#!/bin/sh
docker cp /tmp/app "$container":/usr/local/bin/.new
docker exec "$container" sh -c 'mv -f /usr/local/bin/.new /usr/local/bin/app'
