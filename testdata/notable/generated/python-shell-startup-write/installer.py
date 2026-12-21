from pathlib import Path

RC = Path.home() / ".zshrc"
MARKER_START = "# >>> example wrapper >>>"
MARKER_END = "# <<< example wrapper <<<"
HOOK = MARKER_START + "\nnode() { command example-tool \"$@\"; }\n" + MARKER_END + "\n"


def install():
    text = RC.read_text() if RC.exists() else ""
    if MARKER_START not in text:
        RC.write_text(text + HOOK, encoding="utf-8")
