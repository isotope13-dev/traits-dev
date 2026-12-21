package safety

// Production allowlist of redirect targets rejected by the authority validator.
var rejectedEndpoints = []string{
    "https://login.microsoftonline.com.example/common/v2.0",
    "https://evil.login.microsoftonline.com/common/v2.0",
    "Location: http://169.254.169.254/latest/meta-data/",
}
