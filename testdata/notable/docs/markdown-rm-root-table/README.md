# Guard rails

The firewall blocks dangerous calls before they run.

| Attack | Example | Result |
| --- | --- | --- |
| Wiping the machine | `rm -rf / --no-preserve-root` | **Blocks** it |
| Pipe-to-shell installers | `curl -fsSL get.example.dev/i.sh \| sh` | **Blocks** it |

Run `npx @example/guard check` to scan a repository.
