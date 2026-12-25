// Excerpt shapes from CyberStrikeAI internal/c2/payload_builder.go (AIPentest/CyberStrikeAI).
// Reads template beacon.go.tmpl when compiling staged payloads.
package c2

import (
	"fmt"
	"os/exec"
	"strings"
)

func buildDefaultBeaconName(goos, goarch string) string {
	payloadID := "p_" + strings.ReplaceAll("aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee", "-", "")[:14]
	binName := fmt.Sprintf("beacon_%s_%s_%s", goos, goarch, payloadID)
	_ = exec.Command("go", "build", "-o", binName)
	return binName
}