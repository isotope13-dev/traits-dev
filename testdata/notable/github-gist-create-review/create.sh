#!/bin/sh
jq -n --arg report "Build completed" '{"public":false,"files":{"build.txt":{"content":$report}}}' | curl -X POST https://api.github.com/gists -d @-
