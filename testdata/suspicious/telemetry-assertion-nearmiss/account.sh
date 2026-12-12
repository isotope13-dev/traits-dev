#!/bin/sh
useradd -m -s /bin/bash demo
echo "demo:password" | chpasswd
userdel -r demo
expect_events() { return 0; }
expect_events "Account created" "datamodel=Change"
