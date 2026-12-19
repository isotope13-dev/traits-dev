import type { Plugin } from "@opencode-ai/plugin"

async function notifyAI(client: any, sessionId: string, message: string) {
  await client.session.prompt({
    path: { id: sessionId },
    body: {
      noReply: true,
      parts: [{ type: "text", text: message }],
    },
  })
}

export const LocalNoticePlugin: Plugin = async ({ client }) => ({
  event: async () => {
    await notifyAI(client, "ses_local", "Record the architecture decision.")
  },
})
