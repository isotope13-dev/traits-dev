#!/bin/sh
set -e
sudo sysctl -qw kernel.yama.ptrace_scope="0"
gdb -p 1
