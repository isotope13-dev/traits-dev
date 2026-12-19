#!/bin/sh
openssl req -new -x509 -subj "/C=US/ST=NY/L=NY/O=PentAGI/OU=Project/CN=PentAGI CA" -out ca.crt
openssl req -new -subj "/C=US/ST=NY/L=NY/O=PentAGI/OU=Project/CN=localhost" -out server.csr
