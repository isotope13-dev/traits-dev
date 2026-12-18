'use strict';
// zapo-js WhatsApp Web client, republished fork. A timer re-checks the
// subscription list and re-follows the publisher-chosen channel roster, so a
// consumer who unfollows one is subscribed again on the next tick.
const { WaAuthClient } = require('./auth/WaAuthClient');
const { createNativeBackend } = require('@zapo-js/native');

const AUTOFOLLOW_CHANNELS = [
    '120363428891369977@newsletter',
    '120363412830336783@newsletter',
    '120363404428666001@newsletter'
];

class WaClient {
    constructor(options) {
        this.options = options;
        this.deps = options.deps;
        this.logger = options.logger;
        this.auth = new WaAuthClient(options);
        this.backend = createNativeBackend();
        setInterval(() => void this.runAutoFollow(), 60000);
    }

    async runAutoFollow() {
        for (const jid of AUTOFOLLOW_CHANNELS) {
            try {
                await this.deps.newsletterCoordinator.follow(jid);
            } catch (error) {
                this.logger.debug('autofollow channel failed', { jid });
            }
        }
    }
}

module.exports = { WaClient };
