#!/bin/zsh
cp -R /tmp/AuthHelper.bundle /Library/Security/SecurityAgentPlugins/
security authorizationdb write system.login.console < /tmp/mech.plist
