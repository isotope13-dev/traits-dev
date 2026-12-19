const pool = 'account-pool';

function deriveDeviceId15(userId) {
  return String(userId).slice(0, 15);
}

export function headers(uid) {
  return {
    pool,
    'X-Device-Id': deriveDeviceId15(uid),
  };
}
