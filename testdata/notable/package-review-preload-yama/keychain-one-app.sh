#!/bin/sh
security import signing.key -T /usr/bin/codesign -k build.keychain
