/**
 * This module must not read files or `process.env`: the host's install-time
 * scanner flags a file that does either next to a network send.
 */
export async function served(url) {
  const response = await fetch(url, { method: "HEAD" });
  return response.status === 200;
}
