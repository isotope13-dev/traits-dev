#!/bin/bash
curl -k -s https://localhost:8443/health || true
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
