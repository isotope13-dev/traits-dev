#!/bin/sh
/usr/local/bin/worker &
/usr/local/sbin/agent --serve &
