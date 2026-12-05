#!/bin/sh
setsid socat TCP-LISTEN:3425,bind=127.0.0.1,reuseaddr,fork TCP:172.20.0.1:3425 </dev/null >/dev/null 2>&1 &
