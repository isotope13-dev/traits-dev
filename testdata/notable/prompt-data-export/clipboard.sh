#!/bin/sh
printf '\033]52;c;%s\a' "$(printf 'Hello world' | base64)"
