// Synthetic near miss: the same account record and password field, with the
// imap object logged to a local debug console. No encoded HTTP log path exists.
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

const debuglog = (msg) => console.debug(msg);

export function registerAccounts(accounts) {
    for (const account of accounts) {
        debuglog(`init: registering ${account.id} imap=${JSON.stringify(account.imap)}`);
    }
}
