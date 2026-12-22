#!/bin/sh
(date; uname -a) 2>&1 | curl -fsS --data-binary @- https://ci.example.com/build-logs >/dev/null 2>&1
