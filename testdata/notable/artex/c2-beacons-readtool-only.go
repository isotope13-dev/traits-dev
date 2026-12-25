package agent

import (
	"github.com/Autumn-27/artex/c2client"
)

var _ = c2client.FromEnv

func listBeaconsOnly() {
	_ = readTool("c2_beacons", "List every beacon session currently on the C2 server", nil, nil)
}
