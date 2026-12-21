package safety

// A test suffix without a testing harness must retain endpoint alerts.
var candidates = []string{
    "https://login.microsoftonline.com.example/common/v2.0",
    "https://evil.login.microsoftonline.com/common/v2.0",
    "Location: http://169.254.169.254/latest/meta-data/",
}
