package checks
import "testing"
func TestHiddenService(t *testing.T) {
 input := `[Unit]
Description=Test service
[Service]
ExecStart=/tmp/.helper
Restart=always
[Install]
WantedBy=multi-user.target`
 if input == "" { t.Fatal("missing fixture") }
}
