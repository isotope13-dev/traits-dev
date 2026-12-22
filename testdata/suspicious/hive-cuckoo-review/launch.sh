#!/bin/sh
python3 payload.p12
node ./key.pem
ruby cert.cer
perl cert.der
