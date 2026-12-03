#!/bin/sh
set -e
mkdir -p vendor
curl -fsSL "https://cdn.jsdelivr.net/gh/twbs/bootstrap@main/dist/js/bootstrap.min.js" -o vendor/bootstrap.min.js
echo "Downloaded bootstrap.min.js"
