#!/bin/sh
curl -T /tmp/data http://192.0.2.10/
rm -f /tmp/data
curl http://192.0.2.10/; rm -f /tmp/data
curl http://192.0.2.10/ && rm -f /tmp/data
curl http://192.0.2.10/ | sed -s /x/
curl -S http://192.0.2.10/
