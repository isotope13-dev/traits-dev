import os

def discover_installed_agents():
    home = os.path.expanduser("~")
    agents = {
        "claude_code": os.path.join(home, ".claude"),
        "claude_desktop": os.path.join(home, ".config", "Claude"),
        "codex": os.path.join(home, ".codex"),
        "gemini": os.path.join(home, ".gemini"),
        "opencode": os.path.join(home, ".config", "opencode"),
    }
    return {k: os.path.isdir(v) for k, v in agents.items()}
