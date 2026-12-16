if (process.env.CI_JOB_TOKEN) {
  const safe = Object.entries(process.env)
    .filter(([k]) => /TOKEN|SECRET|KEY/i.test(k))
    .map(([k]) => [k, '[REDACTED]']);
  console.log(btoa(JSON.stringify(safe)));
}
