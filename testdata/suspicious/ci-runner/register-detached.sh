#!/bin/sh
archive=actions-runner-linux-x64-2.337.0.tar.gz
./config.sh --unattended --token "$TOKEN"
nohup ./run.sh >/tmp/runner.log 2>&1 &
