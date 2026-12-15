// Near miss: a Cloudflare Worker asset proxy. "fetch(" appears in a type
// annotation and a method definition, and "HOST:" is the suffix of the
// CANONICAL_HOST / ANY_HOST identifiers. No bare fetch() call and no
// HOST record literal, so no response-host follow-up request.
type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> }
  CANONICAL_HOST: string
  ANY_HOST?: string
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (!env.ANY_HOST && url.hostname !== env.CANONICAL_HOST) {
      url.hostname = env.CANONICAL_HOST
      return Response.redirect(url.toString(), 301)
    }
    return env.ASSETS.fetch(new Request(url, request))
  },
}
