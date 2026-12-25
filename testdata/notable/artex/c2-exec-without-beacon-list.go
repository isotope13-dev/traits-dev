package agent

import (
	"github.com/Autumn-27/artex/db"
)

var _ = db.Open

func lookupOnly() {
	_ = readTool("kb_search", "Search the local knowledge base", nil, nil)
	_ = writeTool("c2_exec", "Dispatch a command to the given C2 beacon", nil, nil)
}
