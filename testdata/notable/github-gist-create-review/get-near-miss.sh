#!/bin/sh
jq -n --arg report "Build completed" '{"public":false,"files":{"build.txt":{"content":$report}}}' | curl -X GET https://api.github.com/gists -d @-
