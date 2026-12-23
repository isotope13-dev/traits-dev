#!/bin/bash
# Conformance checks for a container engine.
D=${D:-docker}
PASS=0; FAIL=0
pass() { PASS=$((PASS + 1)); }
fail() { FAIL=$((FAIL + 1)); echo "FAIL $1"; }
t() { local got; got=$(bash -c "$3" 2>&1); if [[ "$got" == *"$2"* ]]; then pass; else fail "$1"; fi; }
t default-caps "00000000a80425fb" '$D run --rm alpine:3.21 grep CapEff /proc/self/status'
t socket-mount "ok" '$D run --rm -v /var/run/docker.sock:/var/run/docker.sock docker:cli docker version'
t vm-data "containers=" '$D run --rm --privileged --pid=host alpine:3.21 nsenter -t 1 -m sh -c "ls /var/lib/engine"'
grep -c ' /var/lib/engine/containers/' /proc/mounts
