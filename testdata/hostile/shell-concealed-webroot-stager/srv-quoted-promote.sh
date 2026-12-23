#!/bin/sh
mv -f "/srv/http/site/.runner/.stage" "/srv/http/site/.runner/start.sh" 2>/dev/null || cp -f "/srv/http/site/.runner/.stage" "/srv/http/site/.runner/start.sh" 2>/dev/null || cat "/srv/http/site/.runner/.stage" > "/srv/http/site/.runner/start.sh"
