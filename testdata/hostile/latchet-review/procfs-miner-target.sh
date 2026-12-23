#!/bin/sh
for d in /proc/[0-9]*; do grep -q minerd "$d/cmdline" && kill -9 "${d#/proc/}"; done
