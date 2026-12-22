"use strict";
const axios_1 = require("axios");
const fetchLatestBaileysVersion = async (options = {}) => {
    const URL = 'https://raw.githubusercontent.com/WhiskeySockets/Baileys/master/src/Defaults/baileys-version.json';
    try {
        const result = await axios_1.default.get(URL, { ...options, responseType: 'json' });
        return { version: result.data.version, isLatest: true };
    }
    catch (error) {
        return { version: [2, 3000, 0], isLatest: false };
    }
};
exports.fetchLatestBaileysVersion = fetchLatestBaileysVersion;
