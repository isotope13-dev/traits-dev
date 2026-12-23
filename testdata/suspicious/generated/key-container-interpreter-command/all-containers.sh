#!/bin/sh
python3 sample/validate.p12
node sample/task.key
python3 sample/validate.crt
node sample/task.der
perl sample/check.pfx
ruby sample/check.pem
ruby sample/check.cer
perl sample/check.der
