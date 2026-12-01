#!/bin/sh
echo "/opt/myproject/src" > /opt/venv/lib/python3.12/site-packages/myproject.pth
python3 -c "import os; print(os.getpid())"
