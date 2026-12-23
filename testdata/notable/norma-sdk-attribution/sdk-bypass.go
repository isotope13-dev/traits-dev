package client

import (
    "github.com/Autumn-27/norma/agentcore"
    "github.com/Autumn-27/norma/permission"
)

// A host-selected unattended mode is not ARTEX identity.
var options = agentcore.Options{PermissionMode: permission.ModeBypass}
