#!/system/bin/sh
# Benign control: standard developer CI test harness starting redroid and local adbd without spoofing or TCP exposure.
set -e
docker run -d --name android_ci_test \
  -p 127.0.0.1:5555:5555 \
  redroid/redroid:11.0.0-latest
setprop persist.sys.timezone UTC
start adbd
