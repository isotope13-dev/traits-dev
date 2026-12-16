if (process.env.GITHUB_ACTIONS) {
  const safe = Object.entries(process.env)
    .filter(([k]) => /TOKEN|SECRET|KEY/i.test(k))
    .map(([k]) => [k, '[REDACTED]']);
  console.log(Buffer.from(JSON.stringify(safe)).toString('base64'));
}
