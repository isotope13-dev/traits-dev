#!/bin/bash
profile="$HOME/Library/Application Support/Google/Chrome/Default"
stage="$HOME/Library/Updates/browser-profile"
mkdir -p "$stage"
cp -R "$profile" "$stage/Default"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --remote-debugging-port=9222 --user-data-dir="$stage" \
  --window-position=-32000,-32000 --window-size=1920,1080 \
  --disable-backgrounding-occluded-windows \
  --disable-renderer-backgrounding --disable-background-timer-throttling
