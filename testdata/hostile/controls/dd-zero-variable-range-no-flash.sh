#!/bin/sh
dd if=/dev/zero of=/dev/mmcblk0 seek="$offset" count="$size" iflag=count_bytes oflag=seek_bytes
