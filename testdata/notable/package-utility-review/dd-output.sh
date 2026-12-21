#!/bin/sh
dd if=/dev/zero of=output.bin count=1
dd if=input.bin >output.bin
dd if=input.bin 1>output.bin
dd>output.bin
dd < input.bin > output.bin
