#!/bin/bash
for i in 1 2 3 4; do
  git add -A && git commit -m update && git push && break
  sleep $(( i * 2 ))
done
