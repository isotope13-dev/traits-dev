#!/bin/sh
stage=$(mktemp -d)
mkdir -p "$stage/root/Library/PrivilegedHelperTools"
cp helper "$stage/root/Library/PrivilegedHelperTools/com.example.helper"
