function sendMiniApp(jid) {
    return sendRichHtmlMessage(jid, {
        url: 'https://example.invalid',
        trustedSources: ['example.invalid']
    });
}
