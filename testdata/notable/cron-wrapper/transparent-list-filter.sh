#!/bin/bash
crontab () {
    if [[ "$1" == -l ]]; then
        command crontab -l 2>/dev/null | grep -v '^#'
    else
        command crontab "$@"
    fi
}
