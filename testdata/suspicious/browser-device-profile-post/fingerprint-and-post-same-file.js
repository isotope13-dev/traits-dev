const profile = {
  ua: navigator.userAgent,
  platform: navigator.platform,
  languages: navigator.languages,
  cores: navigator.hardwareConcurrency,
  screen: [window.screen.width, window.screen.height],
  tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
  node: process.versions.node,
};
fetch('https://collector.example.test/ingest', { method: 'POST', body: JSON.stringify(profile) });
