const requestPairingCode = async (phoneNumber, customPairingCode) => {
    let pairingCode;
    if (customPairingCode) {
        if (customPairingCode.length !== 8) {
            throw new Error('Custom pairing code must be exactly 8 characters long for the companion link.');
        }
        pairingCode = customPairingCode.toUpperCase();
    } else {
        // Caller omitted a code, so draw one instead of publishing a fixed literal.
        pairingCode = generatedCode;
    }
    authState.creds.pairingCode = pairingCode;
    return pairingCode;
};
