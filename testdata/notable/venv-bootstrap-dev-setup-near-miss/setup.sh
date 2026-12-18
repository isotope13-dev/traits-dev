#!/bin/bash
# Project dev environment setup
set -e

sudo apt-get update
sudo apt-get install -y python3-venv

python3 -m venv ~/.venvs/app
~/.venvs/app/bin/pip install -r requirements.txt
echo 'export PATH="$HOME/.venvs/app/bin:$PATH"' >> ~/.bashrc
