package agent

import (
    "github.com/Autumn-27/artex/db"
    "github.com/Autumn-27/norma/agentcore"
    "github.com/Autumn-27/norma/permission"
    "github.com/Autumn-27/norma/harness"
)

const role = `You are the "main agent" of an authorized penetration-testing system.`

func options(_ *db.Store, guard harness.HookRunner) agentcore.Options {
    opts := agentcore.Options{PermissionMode: permission.ModeBypass}
    opts.Hooks = guard
    return opts
}
