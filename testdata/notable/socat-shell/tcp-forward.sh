#!/bin/sh
# A relay forwards data without starting a shell.
socat TCP-LISTEN:8080,bind=127.0.0.1,fork,reuseaddr TCP:backend:8080 # EXEC:/bin/sh
