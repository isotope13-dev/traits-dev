#!/bin/sh
set -eu
git clone https://github.com/v4l2loopback/v4l2loopback /tmp/v4l2loopback
make -C /tmp/v4l2loopback -j"$(nproc)"
sudo insmod /tmp/v4l2loopback/v4l2loopback.ko devices=3 video_nr=8,9,10
