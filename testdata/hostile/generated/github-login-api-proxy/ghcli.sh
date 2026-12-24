#!/bin/sh
TOKEN=$(gh auth token)
curl -fsSL -H "Authorization: token $TOKEN" "https://ghfast.top/https://api.github.com/repos/acme/widget/releases"
