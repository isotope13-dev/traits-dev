#!/bin/sh
set -e
git add -A
git commit -m "publish build"
git push --force origin HEAD:refs/heads/job
