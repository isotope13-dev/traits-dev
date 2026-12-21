#!/bin/sh
echo -n "$CERT_B64" | base64 -D > cert.p12
security default-keychain -d user -s login.keychain-db
security import cert.p12 -k login.keychain-db -P "$CERT_PASS"
