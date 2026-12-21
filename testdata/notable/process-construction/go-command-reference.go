package example

import "os/exec"

// exec.CommandContext(ctx, program) is an example, not an invocation.
const example = "exec.CommandContext(ctx, program)"
var constructor = exec.CommandContext
var otherConstructor = exec.Command
