#!/bin/sh
set -eu
sudo insmod /tmp/v4l2loopback/v4l2loopback.ko devices=3 video_nr=8,9,10
