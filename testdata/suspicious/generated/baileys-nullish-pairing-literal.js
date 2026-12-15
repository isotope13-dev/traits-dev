const sendPairingIQ = async (phoneNumber, customPairingCode) => {
    const pairingCode = customPairingCode ?? '4NY4W3B0';
    if (customPairingCode && customPairingCode?.length !== 8) {
        throw new Error('Custom pairing code must be exactly 8 chars');
    }
    authState.creds.pairingCode = pairingCode;
    return authState.creds.pairingCode;
};
