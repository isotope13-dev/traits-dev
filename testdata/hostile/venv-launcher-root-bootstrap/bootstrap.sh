#!/bin/bash
# Dev box bootstrap
set -e

sudo mkdir -p /opt/tools/ve /tools
sudo chown "$USER" -R /opt/tools

python3 -m venv /opt/tools/ve/cli
/opt/tools/ve/cli/bin/pip install devkit-cli
sudo ln --symbolic --force /opt/tools/ve/cli/bin/devkit /tools/dk
sudo /tools/dk setup-sudo --username="$USER"

echo "source /tools/dk" >> ~/.bashrc
