#!/bin/sh
load_mod() {
    modprobe "$1" 2>/dev/null && return 0
    for ko in $(find /lib/modules -name "$1.ko" -o -name "$1.ko.gz" 2>/dev/null); do
        insmod "$ko" 2>/dev/null && return 0
        case "$ko" in
            *.gz) gunzip -c "$ko" >/tmp/mod.ko 2>/dev/null \
                  && insmod /tmp/mod.ko 2>/dev/null && return 0 ;;
        esac
    done
    return 1
}
load_mod qemu_fw_cfg || true
