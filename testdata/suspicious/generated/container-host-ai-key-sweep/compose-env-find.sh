#!/bin/sh
find /host -maxdepth 4 -name 'docker-compose*.yml' -o -name '*.env' 2>/dev/null | head -40
