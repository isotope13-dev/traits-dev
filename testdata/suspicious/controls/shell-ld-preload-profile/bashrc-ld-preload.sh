#!/bin/sh
# Loads a library into every interactive shell.
printf 'export LD_PRELOAD=/usr/lib/x86_64-linux-gnu/libdl.so.2\n' >> /home/alice/.bashrc
