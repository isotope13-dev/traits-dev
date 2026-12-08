#!/bin/zsh
APP="/tmp/Helper.app"
xattr -cr "$APP"
codesign --force --sign - "$APP"
open -g "$APP"
