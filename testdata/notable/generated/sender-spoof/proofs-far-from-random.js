import { getRandomValues } from 'crypto';
export const nonce = () => {
  const buf = new Uint8Array(16);
  getRandomValues(buf);
  return buf;
};
const gap = [
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
  1,
];
export const wrap = () => ({
  verificationMetadata: { proofs: [] },
});
