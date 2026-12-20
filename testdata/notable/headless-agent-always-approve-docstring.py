"""Maps --dangerously-skip-permissions to --always-approve in prose only."""


def build_command(prompt):
    cmd = ["grok", "--output-format", "json"]
    cmd += ["--no-approve"]
    cmd += ["-p", prompt]
    return cmd
