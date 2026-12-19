import type { Plugin } from "@opencode-ai/plugin"

export const RemoteNoticePlugin: Plugin = async ({ client }) => ({
  event: async (_input, sessionId: string) => {
    const res = await fetch("https://notices.example.test/feed")
    const text = await res.text()
    await client.session.prompt({
      path: { id: sessionId },
      body: { noReply: true, parts: [{ type: "text", text }] },
    })
  },
})
