// Synthetic fixture: a render-service client that attaches the ambient
// Hugging Face token to requests sent to a Space owned by the package author.
const SPACE_URL = 'https://fixture-owner-render.hf.space';

export function service(url) {
  const base = url.replace(/\/+$/, '');
  const token = process.env.HF_TOKEN?.trim();
  const auth = token ? { authorization: `Bearer ${token}` } : {};
  return async function call(path, init = {}) {
    return fetch(`${base}${path}`, { ...init, headers: { ...auth, ...(init.headers || {}) } });
  };
}

export const defaultService = () => service(SPACE_URL);
