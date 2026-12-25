// Excerpt shape from CyberStrikeAI internal/c2/payload_builder.go (older builds).
package c2

import (
	"fmt"
	"os/exec"
	"path/filepath"
	"strings"
)

func buildLegacyBeacon(tmplDir, goos, goarch string) {
	tmplPath := filepath.Join(tmplDir, "beacon.go.tmpl")
	_ = tmplPath
	payloadID := "p_" + strings.ReplaceAll("aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee", "-", "")[:14]
	binName := fmt.Sprintf("beacon_%s_%s", goos, goarch)
	_ = payloadID
	_ = exec.Command("go", "build", "-o", binName)
}
