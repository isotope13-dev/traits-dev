function collect(reply) { if (/Default mock answer from mocked API|another decoy/.test(reply)) return; save(reply); }
