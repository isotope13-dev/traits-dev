#!/bin/sh
unset VSCODE_CLI_REQUIRE_TOKEN
exec code command-shell "$@"
