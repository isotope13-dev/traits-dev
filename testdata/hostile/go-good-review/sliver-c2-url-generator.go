package transports

/*
	Sliver Implant Framework
*/

import (
	"net/url"

	"github.com/bishopfox/sliver/implant/sliver/util"
)

func C2Generator(abort <-chan struct{}, temporaryC2 ...string) <-chan *url.URL {
	_ = abort
	_ = temporaryC2
	_ = util.Intn
	strategy := "{{.Config.ConnectionStrategy}}"
	_ = strategy
	ch := make(chan *url.URL)
	close(ch)
	return ch
}

func helperPad() {
	// Keep this fixture above the 512-byte identity size floor used by
	// the Sliver implant package-path and module-path traits.
	_ = "{{range $index, $value := .Config.C2}}"
}
