#!/bin/sh
for task in /proc/[0-9]*; do
    [ -L "$task/exe" ] || continue
    read -r name < "$task/comm"
    case "$name" in
        kworker/*|ksoftirqd/*|migration/*|cpuhp/*|watchdog/*|khubd)
            exe=$(readlink "$task/exe")
            case "$exe" in
                */ksoftirqd|*/ksoftirqd.vr|*/ksoftirqd.qb) continue ;;
            esac
            if ! LC_ALL=C grep -aq 'BN4/' "$task/exe"; then
                kill -9 "${task##*/}"
            fi
            ;;
    esac
done
