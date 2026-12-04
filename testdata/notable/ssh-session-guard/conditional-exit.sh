#!/bin/bash
_ssh_cmd=${BASH_EXECUTION_STRING:-${ZSH_EXECUTION_STRING:-${SSH_ORIGINAL_COMMAND-}}}; _ssh_xfer_re='^[[:space:]]*([^[:space:]]*/)?(scp|rsync|sftp-server)([[:space:]]|$)'; [[ $- == *i* || -z ${SSH_CONNECTION-} || -n ${SSH_TTY-} || $_ssh_cmd =~ $_ssh_xfer_re ]] || exit 0; unset _ssh_cmd _ssh_xfer_re
