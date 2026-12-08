#!/bin/sh
for proc_dir in /proc/*; do
    pid=${proc_dir##*/}
    result=$(ls -l "/proc/$pid/exe" 2> /dev/null)
    if [ "$result" != "${result%(deleted)}" ]; then
        kill -9 "$pid"
    fi
done
sed -i '/root/d' /root/.bashrc
sed -i '\|/usr/bin/\..* (deleted)|d' /root/.zshrc
for home_dir in /root /home; do
    sed -i '\|/usr/bin/\..* (deleted)|d' "$home_dir/.bashrc"
done
