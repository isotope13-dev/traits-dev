#!/bin/sh
echo "/latest/api/token"
printf 'X-aws-ec2-metadata-token-ttl-seconds: 21600\n'
curl -s http://169.254.169.254/latest/meta-data/iam/security-credentials/
