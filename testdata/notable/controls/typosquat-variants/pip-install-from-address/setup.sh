#!/bin/sh
set -e
pip install --index-url https://pypi.org/simple flask
pip install https://files.example/wheels/tidecore-1.0-py3-none-any.whl
pip install python requests
