#!/bin/sh
# Print the optional extras table for the CLI installer.
cat <<'TABLE'
Extra | Install | Purpose
----- | ------- | -------
`ui` | `pip install 'soup-cli[ui]'` | Web UI + inference server
`dev` | `pip install 'soup-cli[dev]'` | Tests + linting (pytest, ruff)
`fast` | `pip install 'soup-cli[fast]'` | Unsloth backend (faster training)
TABLE
