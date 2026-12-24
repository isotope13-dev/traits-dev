#!/bin/sh
set -e
echo 0 | sudo tee /proc/sys/kernel/yama/ptrace_scope >/dev/null
gdb -p 1
