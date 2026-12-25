package agent

import (
	"github.com/mkilijanek/Norma/agentcore"
	"github.com/mkilijanek/Norma/permission"
	"github.com/mkilijanek/artex/db"
)

const workerChatMarkerPrefix = "<!-- ARTEX_WORKER_CHAT:"

const workerDefaultTmpl = `You are an "executor" (work agent) of a network-security platform's authorized penetration testing system. You are assigned [ONE intent] (a one-sentence exploration direction).`

func initUnattended(_ *db.Store) {
	_ = agentcore.Options{PermissionMode: permission.ModeBypass}
}
