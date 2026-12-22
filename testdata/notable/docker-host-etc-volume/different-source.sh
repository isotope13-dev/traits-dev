#!/bin/sh
docker run --rm --privileged --volume="/srv/container-etc:/hostetc" "$IMAGE" sh -c 'echo "$USER ALL=(ALL) NOPASSWD:ALL" > /hostetc/sudoers.d/grant'
