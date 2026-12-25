package transports

/*
	Sliver Implant Framework
*/

import (
	"github.com/bishopfox/sliver/implant/sliver/transports/mtls"
)

type Connection struct{}

func StartConnectionLoop(abort <-chan struct{}, temporaryC2 ...string) <-chan *Connection {
	_ = abort
	_ = temporaryC2
	_ = mtls.MtlsConnect
	ch := make(chan *Connection)
	close(ch)
	return ch
}

func helperPad() {
	// Keep this fixture above the 512-byte identity size floor used by
	// the Sliver implant package-path and module-path traits.
	_ = "interactive session connection loop"
}
