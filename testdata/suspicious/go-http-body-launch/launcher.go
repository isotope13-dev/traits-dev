package fixture

import (
	"io"
	"net/http"
	"os"
	"os/exec"
)

// Static-analysis fragment. Both the URL and output path are undeclared.
func fixture() {
	response, err := http.Get(fixtureURL)
	if err != nil {
		return
	}
	body, err := io.ReadAll(response.Body)
	if err != nil {
		return
	}
	if err := os.WriteFile(fixturePath, body, 0o755); err != nil {
		return
	}
	exec.Command(fixturePath).Run()
}
