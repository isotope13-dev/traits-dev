package sandboxnet

// InstallTrust copies the sandbox CA into the Debian trust store and refreshes the bundle, so every
// client on this machine trusts the sandbox's site certificates.
import (
	"os"
	"os/exec"
)

const (
	anchorPath = "/usr/local/share/ca-certificates/sandbox-egress.crt"
	bundlePath = "/etc/ssl/certs/ca-certificates.crt"
)

func InstallTrust(caPEM []byte) error {
	if err := os.WriteFile(anchorPath, caPEM, 0o644); err != nil {
		return err
	}
	out, err := exec.Command("update-ca-certificates").CombinedOutput()
	if err != nil {
		return err
	}
	_ = out
	return nil
}
