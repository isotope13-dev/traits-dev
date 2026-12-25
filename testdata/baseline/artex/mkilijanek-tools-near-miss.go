package client

import (
	"github.com/mkilijanek/Norma-tools/agentcore"
	"github.com/mkilijanek/artex-tools/db"
)

var (
	_ = db.Open
	_ = agentcore.Run
)
