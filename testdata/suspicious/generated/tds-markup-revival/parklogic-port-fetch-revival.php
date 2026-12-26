<!doctype html><html><body><script>
(async () => {
  const meta = JSON.parse(atob("eyJwYXJhbWV0ZXJzIjp7InRpbWV6b25lR2VvIjoiRXVyb3BlL1p1cmljaCIsImlwT3JpZyI6IjE3OC4xOTkuNzYuMjA4In19"));
  meta.abp = document.body.getAttribute("abp");
  meta.tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  meta.wd = navigator.webdriver;
  meta.gpu = navigator.gpu ? await navigator.gpu.requestAdapter() : null;
  const r = await fetch("https://router.parklogic.com:443", { method: "POST", body: JSON.stringify(meta) });
  const html = await r.text();
  document.body.innerHTML = html;
  document.body.getElementsByTagName("script");
  document.body.querySelectorAll("script").forEach(n => {
    const s = document.createElement("script");
    s.textContent = n.textContent;
    n.parentNode.replaceChild(s, n);
  });
})();
</script></body></html>
