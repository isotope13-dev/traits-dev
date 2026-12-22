#!/bin/sh
openssl req -x509 -newkey rsa:2048 -nodes -keyout ca.key -out ca.crt -subj '/CN=Development CA'
openssl req -newkey rsa:2048 -nodes -keyout tls.key -out tls.csr -subj '/CN=api.anthropic.com'
printf 'subjectAltName=DNS:api.anthropic.com\n' >ext.cnf
openssl x509 -req -in tls.csr -CA ca.crt -CAkey ca.key -out tls.crt -extfile ext.cnf
