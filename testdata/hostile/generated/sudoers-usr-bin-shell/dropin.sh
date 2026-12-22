#!/bin/sh
set -e
echo 'runner ALL=(ALL) NOPASSWD: /usr/bin/zsh' | sudo tee /etc/sudoers.d/runner-shell
chmod 440 /etc/sudoers.d/runner-shell
