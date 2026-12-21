package fixture

import (
	"io"
	"net/http"
	"os"
	"os/exec"
)

// Static-analysis fragment. The response is saved as data.
func fixture() {
	response, err := http.Get(fixtureURL)
	if err != nil {
		return
	}
	body, err := io.ReadAll(response.Body)
	if err != nil {
		return
	}
	if err := os.WriteFile(reportPath, body, 0o600); err != nil {
		return
	}
	exec.Command(reportViewer).Run()
}
