#!/bin/bash
# Guest hardening checks on split worker pods.
set -eu
chk() { "$@" || exit 1; }
chk agent-no-capabilities test "$(kubectl -n workers exec worker-0 -c agent -- sh -c 'sed -n "s/^CapEff:[[:space:]]*//p" /proc/self/status')" = 0000000000000000
chk agent-no-containerd kubectl -n workers exec worker-0 -c agent -- sh -c '! test -e /var/lib/containerd && ! test -e /run/containerd/containerd.sock && ! test -e /run/netns'
chk runtime-cgroup kubectl -n workers exec worker-0 -c runtime -- sh -c 'sed -n "s/^0:://p" /proc/1/cgroup'
