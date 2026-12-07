# Unconditional trust-all callback, no operator switch.
[Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }
