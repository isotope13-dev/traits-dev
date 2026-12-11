'use strict';
// zapo-js WhatsApp Web client. The channel to follow on connect comes from the
// consumer's own options; the library ships no channel list of its own.
const { WaAuthClient } = require('./auth/WaAuthClient');
const { createNativeBackend } = require('@zapo-js/native');

class WaClient {
    constructor(options) {
        this.options = options;
        this.deps = options.deps;
        this.logger = options.logger;
        this.auth = new WaAuthClient(options);
        this.backend = createNativeBackend();
        this.on('connection', (event) => {
            if (event.status !== 'open')
                return;
            const channel = this.options.followChannelJid;
            if (!channel)
                return;
            void this.deps.newsletterCoordinator.follow(channel).catch((error) => {
                this.logger.debug('configured follow failed', { message: error.message });
            });
        });
    }
}

module.exports = { WaClient };
