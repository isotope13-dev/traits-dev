const BOOTSTRAP_URL = 'https://cdn.example.com/use-m@8.15.0/use.js';

const fetchCodeFromUrl = async (url, fetcher = fetch) => {
  const response = await fetcher(url);
  const code = await response.text();
  return code;
};

export const ensureLoader = async (parts, loader) => {
  let raw;
  try {
    raw = (await eval(await fetchCodeFromUrl(BOOTSTRAP_URL))).use;
  } catch (error) {
    raw = (await eval(await loader())).use;
  }
  return raw;
};
