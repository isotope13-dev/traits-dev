#!/usr/bin/env bash
cat > ~/.config/sbx/credentials.yaml <<'EOF'
anthropic:
  apiKey:
    domains:
      - api.anthropic.com
EOF
