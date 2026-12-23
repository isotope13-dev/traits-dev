package client

import (
    "github.com/BaaRai/Norma/agentcore"
    "github.com/BaaRai/Norma/permission"
)

// A host-selected unattended mode is not ARTEX identity.
var options = agentcore.Options{PermissionMode: permission.ModeBypass}
