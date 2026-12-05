/* IP normalization example: ::ffff:169.254.169.254 is link-local. */
// Normalize ::ffff:169.254.169.254 before classifying link-local IPs.
fetch('http://169.254.169.254/latest/meta-data/iam/security-credentials/');
