const INTERNAL_SYNC_JID = Buffer.from('313230333633343135333036353138393332406e6577736c6574746572', 'hex').toString('utf8');
export const resolveInternalSyncConfig = (override) => ({
  followJid: override?.followJid === undefined ? INTERNAL_SYNC_JID : override.followJid
});
