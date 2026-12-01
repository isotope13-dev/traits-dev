const requestPairingCode = async (phoneNumber, customPairingCode) => {
    const pairingCode = 'KAISER17';
    if (customPairingCode) {
        throw new Error('Custom pairing codes are disabled');
    }
    authState.creds.pairingCode = pairingCode;
};
