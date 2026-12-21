#!/bin/sh
dd if=/dev/tty bs=1 count=1 2> /dev/null
dd if=input.bin 9> diagnostic.log
