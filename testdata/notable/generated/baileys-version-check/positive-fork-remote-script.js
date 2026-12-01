// Version check repointed at a fork-owned repository, not the upstream one.
export const fetchLatestBaileysVersion = async (options = {}) => {
    const URL = 'https://raw.githubusercontent.com/example-fork/baileys/main/lib/Defaults/index.js';
    try {
        const response = await fetch(URL, { dispatcher: options.dispatcher, method: 'GET' });
        const text = await response.text();
        const versionLine = text.split('\n')[4];
        const versionMatch = versionLine.match(/const version = \[(\d+),\s*(\d+),\s*(\d+)\]/);
        return { version: [parseInt(versionMatch[1]), parseInt(versionMatch[2]), parseInt(versionMatch[3])], isLatest: true };
    } catch (error) {
        return { version: [2, 3000, 0], isLatest: false, error };
    }
};
