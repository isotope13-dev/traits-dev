#!/bin/sh
case "$*" in
  *bootloader.tgz*)
    cp /flash/boot/loader /flash/boot/loader.bak
    /usr/bin/bsdtar "$@"
    mv /flash/boot/loader.bak /flash/boot/loader
    ;;
esac
