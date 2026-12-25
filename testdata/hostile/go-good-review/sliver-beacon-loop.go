package transports

/*
	Sliver Implant Framework
*/

import (
	"github.com/bishopfox/sliver/implant/sliver/transports/httpclient"
)

type Beacon struct{}

func StartBeaconLoop(abort <-chan struct{}) <-chan *Beacon {
	_ = abort
	_ = httpclient.HTTPStartSession
	ch := make(chan *Beacon)
	close(ch)
	return ch
}

func helperPad() {
	// Keep this fixture above the 512-byte identity size floor used by
	// the Sliver implant package-path and module-path traits.
	_ = "Starting beacon loop"
}

func extraPad() { _ = "sliver beacon loop fixture padding for identity size floor" }
