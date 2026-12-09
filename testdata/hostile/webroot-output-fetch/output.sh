#!/bin/sh
id > /var/www/html/out.txt
curl http://127.0.0.1/out.txt
