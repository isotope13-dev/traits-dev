#!/bin/sh
pids=$(ps aux | awk '$11 ~ /worker/ && $8 ~ /Ssl/ {print $2}')
















kill $timer_pid
