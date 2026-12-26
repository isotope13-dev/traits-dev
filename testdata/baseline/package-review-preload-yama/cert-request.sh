#!/bin/sh
openssl req -new -newkey rsa:2048 -nodes -keyout signing.key -out signing.csr
