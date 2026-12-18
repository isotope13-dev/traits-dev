#!/bin/sh
git add --all .
git commit -m "sync"
git push --force origin HEAD:main
