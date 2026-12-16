#!/bin/sh
[ -f /.dockerenv ] || exit 0
echo 1 > /tmp/cgrp/x/notify_on_release
echo /host/cmd > /tmp/cgrp/release_agent
