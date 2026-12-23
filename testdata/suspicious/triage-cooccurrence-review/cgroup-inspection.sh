#!/bin/sh
if [ -f /.dockerenv ]; then
  cat /sys/fs/cgroup/demo/notify_on_release /sys/fs/cgroup/release_agent
fi
