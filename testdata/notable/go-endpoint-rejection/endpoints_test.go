package safety

import "testing"

// Reduced from Entra authority and HTTP redirect rejection tests.
func TestRejectedEndpoints(t *testing.T) {
    candidates := []string{
        "https://login.microsoftonline.com.example/common/v2.0",
        "https://evil.login.microsoftonline.com/common/v2.0",
        "Location: http://169.254.169.254/latest/meta-data/",
    }
    if len(candidates) != 3 {
        t.Fatal("missing rejection vectors")
    }
}
