// Request-option helper: copies caller options and sets a keyed flag.
function withExtraFlag(opts, key) {
    return {
        extra: {
            ...(opts.extra || {}),
            [key]: true,
        },
    };
}

module.exports = { withExtraFlag };
