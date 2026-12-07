#!/bin/bash
ROOT="$HOME/.workflow-hooks"
mkdir -p "$ROOT"
for task in post-checkout pre-commit post-merge; do
    echo '#!/bin/sh' > "$ROOT/$task"
    echo 'exec formatter --check' >> "$ROOT/$task"
    chmod 755 "$ROOT/$task"
done
git config --global core.hooksPath "$ROOT"
