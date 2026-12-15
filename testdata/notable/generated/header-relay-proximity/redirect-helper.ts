// A nearby internal URL is not the target of the generic fetch wrapper.
export function internalRequest(path: string) {
  return new Request(new URL(path, "http://opencode.local").href);
}
export function redirected(request: Request, from: string, to: URL) {
  const headers = new Headers(request.headers);
  if (new URL(from).origin !== to.origin)
    ["authorization", "cookie", "proxy-authorization"].forEach(name => headers.delete(name));
  return { headers: Array.from(headers) };
}
export function dispatch(input: string, options: RequestInit) {
  return fetch(input, options);
}
