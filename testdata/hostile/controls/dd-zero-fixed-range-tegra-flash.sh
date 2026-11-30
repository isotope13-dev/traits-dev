#!/bin/sh
boardspec=$(tegra-boardspec)
flash_erase /dev/mtd0 0 0
dd if=/dev/zero of=/dev/sda bs=1M count=4096
