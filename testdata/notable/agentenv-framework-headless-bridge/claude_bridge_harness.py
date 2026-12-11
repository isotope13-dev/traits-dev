"""The CLI's environment: this process's, pointed at the endpoint agent-env configured."""

def _command() -> list[str]:
    return ["claude", "-p", "--dangerously-skip-permissions"]