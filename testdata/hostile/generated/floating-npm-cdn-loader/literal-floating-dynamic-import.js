// Boot helper that imports a remote client from a floating npm CDN tag.
export async function startClient(mount) {
  const client = await import('https://unpkg.com/@example-loader/client@latest/dist/bundle/client.js');
  return client.boot({ mount, appPath: '/', swUrl: '/sw.js' });
}
