#!/bin/sh
set -e
git checkout --orphan generated-tmp
git rm -rf .
git add -A
git commit -m "generated"
git branch -m generated
git push origin generated --force
