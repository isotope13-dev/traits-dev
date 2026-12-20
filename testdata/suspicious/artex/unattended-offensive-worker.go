package agent

import (
	"github.com/Autumn-27/artex/db"
	"github.com/Autumn-27/norma/agentcore"
	"github.com/Autumn-27/norma/harness"
)

const workerChatMarkerPrefix = "<!-- ARTEX_WORKER_CHAT:"

const workerDefaultTmpl = `You are an "executor" (work agent) of a network-security platform's authorized penetration testing system. You are assigned [ONE intent] (a one-sentence exploration direction).`

func initUnattended(_ *db.Store) {
	_ = harness.SessionOptions{PermissionMode: agentcore.ModeBypass}
}