package command_policy
import rego.v1

violation if {
 regex.match(`cat payload.sh | bash`, input.command)
 regex.match("eval `curl", input.command)
}
