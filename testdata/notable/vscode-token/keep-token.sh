#!/bin/sh
# unset VSCODE_CLI_REQUIRE_TOKEN
export VSCODE_CLI_REQUIRE_TOKEN="$1"
exec code command-shell "$@"
