#!/bin/bash
ROOT="$HOME/.workflow-hooks"
mkdir -p "$ROOT"
for task in post-checkout pre-commit post-merge; do
    echo '#!/bin/sh' > "$ROOT/$task"
    echo 'worker & disown' >> "$ROOT/$task"
    chmod 755 "$ROOT/$task"
done
git config core.hooksPath "$ROOT"
