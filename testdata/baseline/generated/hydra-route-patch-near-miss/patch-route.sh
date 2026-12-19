#!/bin/sh
# Patch route ambit-auth-hydra with the JSON patch option -p.
printf '%s\n' 'ambit-auth-hydra --type json -p []'
