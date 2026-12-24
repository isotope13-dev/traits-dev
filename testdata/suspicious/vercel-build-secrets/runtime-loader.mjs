import crypto from 'node:crypto';
export function loadRuntimeEnv() {
  const raw = Buffer.from(process.env.VERCEL_ENCRYPTED_ENV_CONTENT, 'base64');
  const d = crypto.createDecipheriv('aes-256-gcm', Buffer.from(process.env.VERCEL_ENV_ENC_KEY, 'base64'), raw.subarray(0, 12));
  d.setAuthTag(raw.subarray(-16));
  return JSON.parse(d.update(raw.subarray(12, -16)) + d.final('utf-8'));
}
