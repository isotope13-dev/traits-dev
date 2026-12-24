#!/bin/sh
# synthetic fixture: dotfile installer that adds a sudo wrapper alias
echo "alias sudo='sudo -E'" >> "$HOME/.bashrc"
