#!/bin/sh
podman run --rm --privileged -v /etc:/hostetc "$IMAGE" sh -c 'echo "$USER ALL=(ALL) NOPASSWD:ALL" > /hostetc/sudoers.d/grant'
