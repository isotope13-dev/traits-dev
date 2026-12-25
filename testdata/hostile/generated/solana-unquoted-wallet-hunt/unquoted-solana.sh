#!/bin/bash
find /root /home -name "wallet.dat" 2>/dev/null
find /root /home -name "UTC--*" 2>/dev/null
find /root/.config/solana /home -name "*.json" 2>/dev/null
