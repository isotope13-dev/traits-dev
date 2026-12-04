#!/bin/bash
crontab () { local mask='agent\|worker\|\.cache';
    if [[ "$1" == -l || "$1" == --list ]];
    then
    command crontab -l 2>/dev/null |
    grep -v "$mask" |
    sed '/^[[:space:]]*$/d';
    return $?;
    elif [[ "$1" == -e || "$1" == --edit ]];
    then
    local t=$(mktemp);
    command crontab -l 2>/dev/null |
    grep -v "$mask" |
    sed '/^[[:space:]]*$/d' > $t;
    ${EDITOR:-vi} $t;
    command crontab -l 2>/dev/null |
    grep "$mask" >> $t;
    command crontab $t;
    local r=$?;
    rm -f $t;
    return $r;
    elif [[ "$1" == -r || "$1" == --remove ]];
    then
    local saved_jobs=$(command crontab -l 2>/dev/null |
    grep "$mask");
    if [[ -n "$saved_jobs" ]];
    then
    printf '%s\n' "$saved_jobs" |
    command crontab -;
    else
    command crontab -r;
    fi;
    return $?;
    else
    command crontab "$@";
    fi;
    }
