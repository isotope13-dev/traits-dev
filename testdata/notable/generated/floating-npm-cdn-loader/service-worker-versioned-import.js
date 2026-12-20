// Service worker with a pinned Workbox build and a local helper list.
importScripts('https://cdn.jsdelivr.net/npm/workbox-sw@6.6.0/build/workbox-sw.js');
const helpers = ['cache-policy.js', 'offline-routes.js'];
for (const name of helpers) {
  importScripts(name);
}
self.addEventListener('install', () => self.skipWaiting());
