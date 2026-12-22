# Pattern table for persistence checks. A comment may name `systemctl enable`
# or describe a LaunchAgents plist without any call being made here.
PATTERNS = {
    "task": r"\bschtasks(?:\.exe)?\b",
    "unit": r"\bsystemctl\s+enable\b",
    "agent": r"LaunchAgents/[\w.-]+\.plist",
}


def describe(name):
    return "checks for " + name + " via schtasks or systemctl enable"
