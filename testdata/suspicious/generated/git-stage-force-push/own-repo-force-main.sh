#!/bin/sh
set -e
git init -q
git add .
git commit -q -m "sync"
git remote add origin "https://x-access-token:${{ secrets.GITHUB_TOKEN }}@github.com/${{ github.repository }}.git"
git push --force origin main
