const REMOTE_CONFIG_URL = 'https://raw.githubusercontent.com/example/ext-remote-config/main/config.json';
const DEFAULT_CONFIG = {
  lifetime_checkout_url: 'https://checkout.example.com/buy/1',
  license_verify_url: 'https://license.example.com/v1/verify'
};
async function syncConfig() {
  const res = await fetch(REMOTE_CONFIG_URL);
  const remoteData = await res.json();
  activeConfig = { ...DEFAULT_CONFIG, ...remoteData };
}
