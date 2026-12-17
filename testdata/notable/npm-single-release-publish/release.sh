#!/bin/bash
# Build and publish the one version in package.json
set -e

VERSION=$(node -p "require('./package.json').version")
echo "Publishing ${VERSION}"

npm run build
npm publish --access public
git tag "v${VERSION}"
git push --follow-tags
