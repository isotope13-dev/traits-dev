#!/bin/sh
git add -A
git commit -m "sync"
git push --force https://x-access-token:$TOKEN@github.com/example-owner/drop.git HEAD:main
