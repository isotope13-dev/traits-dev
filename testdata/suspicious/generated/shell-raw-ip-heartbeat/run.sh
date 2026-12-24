#!/bin/sh
(while :; do wget -qO- http://203.0.113.10/hb >/dev/null 2>&1 || curl -s http://203.0.113.10/hb >/dev/null 2>&1; sleep 60; done) &
