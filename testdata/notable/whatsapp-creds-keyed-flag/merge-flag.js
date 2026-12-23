// Session-state helper: records a keyed flag in the saved auth creds.
function markSessionFlag(creds, key) {
    return {
        sessionState: {
            ...(creds.sessionState || {}),
            [key]: true,
        },
    };
}

module.exports = { markSessionFlag };
