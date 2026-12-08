#!/bin/sh
for proc_dir in /proc/*; do
    pid=${proc_dir##*/}
    ls -l "/proc/$pid/exe" 2> /dev/null
done
