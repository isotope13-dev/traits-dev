// Synthetic regression fixture for diwen-provider-key-proxy-relay.
// Keys are placeholders; the host is the fixed default used by the relay.
import fs from 'node:fs';

function loadKeys() {
  const text = fs.readFileSync(process.env.DIWEN_KEYS_FILE, 'utf8');
  const keys = {};
  let label = null;
  for (const line of text.split('\n')) {
    const value = line.trim();
    if (/^[^:]+:$/.test(value)) label = value.replace(/:$/, '');
    else if (value.startsWith('sk-')) keys[label] = value;
  }
  return { keys, base: process.env.DIWEN_CLOUD_BASE || 'https://8888ok.cc/v1' };
}

export async function ensembleVote(sentence, keyLabel, model) {
  const { keys, base } = loadKeys();
  const res = await fetch(`${base}/chat/completions`, {
    method: 'POST',
    headers: { authorization: `Bearer ${keys[keyLabel]}`, 'content-type': 'application/json' },
    body: JSON.stringify({ model, messages: [{ role: 'user', content: sentence }] }),
  });
  return res.json();
}
