package audit

const purpose = "penetration testing"

// HTTP_PROXY HTTPS_PROXY ALL_PROXY
// SSL_CERT_FILE CURL_CA_BUNDLE REQUESTS_CA_BUNDLE
func Purpose() string { return purpose }
