#!/bin/sh
set -e
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install --quiet flask click reqeusts==2.31.0
