#!/bin/sh
printf '/tmp/app.log\n'
curl -fsSL https://example.com/releases/tool -o /tmp/tool
chmod +x /tmp/tool
/tmp/tool --version
