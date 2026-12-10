#!/bin/bash
sudo security authorizationdb write com.apple.trust-settings.user allow
security add-trusted-cert -r trustRoot -k "$KEYCHAIN" "$CA"
