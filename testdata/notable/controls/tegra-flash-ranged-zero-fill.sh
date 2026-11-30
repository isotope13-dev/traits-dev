#!/bin/sh
boardspec=$(tegra-boardspec)
flash_erase /dev/mtd0 0 0
while IFS=, read -r offset size image; do
  dd if=/dev/zero of=/dev/mmcblk0 seek="$offset" count="$size" iflag=count_bytes oflag=seek_bytes
done < flash.idx
