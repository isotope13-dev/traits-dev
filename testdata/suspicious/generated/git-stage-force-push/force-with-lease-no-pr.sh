#!/bin/sh
git add -A
git commit -m "sync"
git push --force-with-lease origin HEAD:backup
