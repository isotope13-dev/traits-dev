#!/bin/sh
# Defensive supply-chain scan helper.
readonly IOC_PATTERN='gh-token-monitor|IfYouRevokeThisTokenItWillWipeTheComputerOfTheOwner|api.masscan.cloud'
scan_path() {
  rg -nH --hidden "$IOC_PATTERN" "$1"
}
