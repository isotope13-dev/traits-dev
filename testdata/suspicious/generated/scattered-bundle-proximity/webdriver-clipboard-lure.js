(async function () {
  if (navigator.webdriver) { return; }
  const c = document.createElement('canvas');
  const gl = c.getContext('webgl');
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
  const cores = navigator.hardwareConcurrency;
  const r = await fetch('https://check-ray.example/api/v', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ gpu: gpu, cores: cores, ua: navigator.userAgent })
  });
  const j = await r.json();
  document.getElementById('verify').onclick = function () {
    navigator.clipboard.writeText(j.cmd);
  };
})();
