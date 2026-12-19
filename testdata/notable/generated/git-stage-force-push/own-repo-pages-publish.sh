#!/bin/sh
set -e
cd pages_staging
git init -q
git config user.name 'snapshot-bot'
git config user.email 'snapshot-bot@users.noreply.github.com'
git checkout -b gh-pages
git add .
git commit -q -m "snapshot"
git remote add origin "https://x-access-token:${{ secrets.GITHUB_TOKEN }}@github.com/${{ github.repository }}.git"
git push --force origin gh-pages
