export function buildPlaywrightTestConfig(baseUrl: string) {
  return {
    use: {
      baseURL: baseUrl,
      headless: true,
      launchOptions: {
        args: ['--no-sandbox', '--disable-dev-shm-usage'],
      },
    },
  };
}
