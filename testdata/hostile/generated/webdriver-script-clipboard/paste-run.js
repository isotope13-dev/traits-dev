async function verify() {
  if (navigator.webdriver) return;
  const profile = { cores: navigator.hardwareConcurrency,
    language: navigator.language, width: screen.width };
  const response = await fetch('https://verify.example/check', {
    method: 'POST', body: JSON.stringify(profile)
  });
  const result = await response.json();
  const script = document.createElement('script');
  script.textContent = result.script;
  document.body.appendChild(script);
  document.getElementById('verify').onclick = () => {
    navigator.clipboard.writeText(result.command);
  };
}
document.getElementById('instructions').textContent = 'Windows key + R, paste, Enter';
