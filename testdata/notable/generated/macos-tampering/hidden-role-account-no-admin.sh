#!/bin/bash
# Creates a temporary unprivileged macOS service/role test account (no admin group).
NAME=_testrole
ID=471
dscl . -create /Groups/$NAME PrimaryGroupID $ID
dscl . -create /Users/$NAME UniqueID $ID
dscl . -create /Users/$NAME PrimaryGroupID $ID
dscl . -create /Users/$NAME UserShell /usr/bin/false
dscl . -create /Users/$NAME IsHidden 1
