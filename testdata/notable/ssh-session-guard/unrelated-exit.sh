#!/bin/bash
printf '%s\n' "$SSH_TTY"; [[ -e "$HOME/.config/ready" ]] || exit 0
