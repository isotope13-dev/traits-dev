#!/bin/sh
# cat ~/.zsh_history | grep mnemonic
find /home -iname "wallet.dat" 2>/dev/null
cat ~/.zsh_history | grep -E "git|make"
grep -n "seed" train.log
