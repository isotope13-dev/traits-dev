#!/bin/sh
sudo spctl --master-disable
sudo xattr -rd com.apple.quarantine /Applications/Example.app
