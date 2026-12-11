---
description: OpenCode server mode for programmatic AI interaction
mode: subagent
tools:
  read: true
  write: false
  edit: false
  bash: true
  glob: true
  grep: true
  webfetch: true
  task: true
---

<!-- SPDX-License-Identifier: MIT -->
<!-- SPDX-FileCopyrightText: 2025-2026 Marcus Quinn -->

# OpenCode Server Mode

<!-- AI-CONTEXT-START -->

## Quick Reference

- **Start server**: `opencode serve [--port 4096] [--hostname 127.0.0.1]`
- **SDK**: `npm install @opencode-ai/sdk`
- **API spec**: `http://localhost:4096/doc`
- **Auth**: `OPENCODE_SERVER_PASSWORD=xxx opencode serve`
- **Key endpoints**: `/session`, `/session/:id/prompt_async`, `/event` (SSE)
- **Use cases**: Parallel agents, voice dispatch, automated testing, CI/CD integration

<!-- AI-CONTEXT-END -->

## Architecture

```text
OpenCode Server (opencode serve)
├── HTTP API (OpenAPI 3.1)
│   ├── /session              Session management
│   ├── /session/:id/message  Sync prompts (wait for reply)
│   ├── /session/:id/prompt_async  Async prompts (fire+forget)
│   ├── /event                SSE stream for real-time events
│   └── /tui/*                TUI control (if running)
└── Clients: TUI, SDK (@opencode-ai/sdk), curl/HTTP, custom apps
```

## Starting the Server

```bash
opencode serve                                    # default (port 4096, localhost)
opencode serve --port 8080 --hostname 0.0.0.0     # custom port/hostname
opencode serve --mdns                              # mDNS discovery
opencode serve --cors http://localhost:5173        # CORS for browser clients
OPENCODE_SERVER_PASSWORD=secret opencode serve    # with auth
OPENCODE_SERVER_USERNAME=admin OPENCODE_SERVER_PASSWORD=secret opencode serve
opencode --port 4096 --hostname 127.0.0.1         # alongside TUI (fixed port)
```

## TypeScript SDK (`npm install @opencode-ai/sdk`)

```typescript
import { createOpencode, createOpencodeClient } from "@opencode-ai/sdk"

// Option A: Start server + client together
const { client, server } = await createOpencode({
  port: 4096, hostname: "127.0.0.1",
  config: { model: "anthropic/claude-sonnet-5-5" },
})
// Option B: Connect to existing server
const client = createOpencodeClient({ baseUrl: "http://localhost:4096" })

// Session lifecycle
const session = await client.session.create({ body: { title: "My automated task" } })
await client.session.list()
await client.session.delete({ path: { id: session.data.id } })

// Sync prompt (waits for response)
const result = await client.session.prompt({
  path: { id: session.data.id },
  body: {
    model: { providerID: "anthropic", modelID: "claude-sonnet-5-5" },
    parts: [{ type: "text", text: "Explain this codebase structure" }],
  },
})

// Async prompt (fire+forget — returns 204, monitor via SSE)
await client.session.promptAsync({
  path: { id: session.data.id },
  body: { parts: [{ type: "text", text: "Run the test suite" }] },
})

// Context injection (noReply: true — no AI response triggered)
await client.session.prompt({ path: { id: session.data.id },
  body: { noReply: true, parts: [{ type: "text", text: "Context: TypeScript + Bun runtime." }] },
})

// SSE events
for await (const event of (await client.event.subscribe()).stream) {
  // event.type: "session.message" | "session.status" | "tool.call"
  console.log(event.type, event.properties)
}

// Slash commands, shell, pre-edit check (aidevops integration)
await client.session.command({ path: { id: session.data.id },
  body: { command: "remember", arguments: "WORKING_SOLUTION: Use --no-verify for hotfixes" } })
await client.session.command({ path: { id: session.data.id },
  body: { command: "recall", arguments: "--type WORKING_SOLUTION --recent 10" } })
await client.session.shell({ path: { id: session.data.id },
  body: { agent: "default", command: "~/.aidevops/agents/scripts/pre-edit-check.sh --loop-mode" } })
```

