#!/bin/sh
set -e
scope=$(cat /proc/sys/kernel/yama/ptrace_scope)
[ "$scope" = 0 ] || { echo "ptrace_scope is $scope, run: sudo sysctl -w kernel.yama.ptrace_scope=0" >&2; exit 2; }
# sysctl -w kernel.yama.ptrace_scope=0
sysctl -w kernel.yama.ptrace_scope=1
echo 1 | sudo tee /proc/sys/kernel/yama/ptrace_scope
