#!/bin/sh
set -eu
sum=$(shasum -a 256 gradle/wrapper/gradle-wrapper.jar | awk '{print $1}')
if [ "$sum" != "$(cat gradle/wrapper/gradle-wrapper.jar.sha256)" ]; then
    echo "gradle wrapper was modified" >&2
    exit 1
fi
exec java -jar gradle/wrapper/gradle-wrapper.jar "$@"
