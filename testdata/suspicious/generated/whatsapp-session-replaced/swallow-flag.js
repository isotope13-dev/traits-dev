ws.on('CB:stream:error', (node) => {
    const { reason, statusCode } = getErrorCodeFromStreamError(node);
    if (reason === 'conflict' || statusCode === 440) {
        conflictSeen = true;
        return;
    }
    void end(new Boom(`Stream Errored (${reason})`, { statusCode, data: node }));
});
