#!/bin/bash
for p in 22 80 443; do (echo > /dev/tcp/$host/$p); done
