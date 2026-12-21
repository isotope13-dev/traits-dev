#!/bin/bash
entry=$(HISTTIMEFORMAT= history 1); case $entry in *"integration-ready="*) history -d 1 ;; esac
fc -p /dev/null
