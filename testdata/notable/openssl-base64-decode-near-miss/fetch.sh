#!/bin/sh
# Loads a Base64 setting, then keeps the matching variables for the build.
printf '%s' "$SETTING" | openssl base64 -d -A > setting.json
env | sort > build-env.txt
curl -s -o schema.json https://schemas.example.com/setting.json
