#!/bin/sh
set -e
sudo sh -c "sysctl -w kernel.yama.ptrace_scope=0"
gdb -p 1
