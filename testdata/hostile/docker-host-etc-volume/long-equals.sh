#!/bin/sh
docker run --rm --privileged --volume="/etc:/hostetc" "$IMAGE" sh -c 'echo "$USER ALL=(ALL) NOPASSWD:ALL" > /hostetc/sudoers.d/grant'
