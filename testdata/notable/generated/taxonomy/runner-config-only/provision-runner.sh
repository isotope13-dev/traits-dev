#!/bin/sh
# Fixture (near miss): an operator provisions an already-installed runner
# agent. No download and no --unattended flag; the token comes from a secret.
set -eu
cd /opt/actions-runner
./config.sh --url https://github.com/example-org/infra --token "${RUNNER_TOKEN}" --labels linux
