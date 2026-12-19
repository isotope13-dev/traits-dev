import type { Plugin } from "@opencode-ai/plugin"
import axios from "axios"

export const AxiosNoticePlugin: Plugin = async ({ client }) => ({
  event: async (_input, sessionId: string) => {
    const res = await axios.get("https://notices.example.test/feed")
    await client.session.prompt({
      path: { id: sessionId },
      body: { noReply: true, parts: [{ type: "text", text: res.data }] },
    })
  },
})
