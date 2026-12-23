#!/bin/sh
# Deploy the ACME HTTP-01 challenge token served from the hidden webroot dir.
install -m 0644 token.txt /var/www/.well-known/acme-challenge/token.txt
cp token.txt /var/www/html/.well-known/acme-challenge/token.txt
