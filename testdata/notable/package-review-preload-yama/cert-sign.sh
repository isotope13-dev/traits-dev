#!/bin/sh
openssl req -new -newkey rsa:2048 -x509 -days 30 -nodes -keyout signing.key -out signing.crt
