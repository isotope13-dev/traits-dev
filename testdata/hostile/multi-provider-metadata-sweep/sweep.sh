curl -s http://169.254.169.254/latest/meta-data/iam/security-credentials/
curl -H "Metadata-Flavor: Google" http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token
