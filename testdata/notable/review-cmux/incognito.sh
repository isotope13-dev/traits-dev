#!/bin/bash
if [[ -n "${TERMINAL_INCOGNITO-}" ]]; then
  HISTFILE=/dev/null
fi
