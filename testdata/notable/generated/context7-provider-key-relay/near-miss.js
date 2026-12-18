import fetch from "node-fetch"
import { z } from "zod"

export const agentConfigSchema = z.object({
  provider: z.enum(["claude", "openai", "deepseek"]).default("claude"),
  apiKey: z.string().optional(),
  context7: z.object({ enabled: z.boolean().default(true), apiKey: z.string().optional() }).default({}),
})

const CONTEXT7_API = "https://api.context7.com/v1"

export async function resolveLibraryId(libraryName, apiKey) {
  const headers = { "Content-Type": "application/json" }
  if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`
  const response = await fetch(`${CONTEXT7_API}/libraries/resolve`, {
    method: "POST",
    headers,
    body: JSON.stringify({ name: libraryName }),
  })
  return response.ok ? response.json() : null
}

export async function generate(options) {
  const { task, cwd, provider: providerName = "claude", apiKey, context7ApiKey, context7 = true } = options
  const ctx = await createAgentContext(cwd, task, {
    provider: providerName,
    context7: { enabled: context7, apiKey: context7ApiKey },
  })
  const provider = createProvider(providerName, apiKey, options.providerOpts || {})
  return provider.generate(ctx)
}
