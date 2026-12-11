'use strict';
// zapo-js WhatsApp Web client, republished fork. The connection handler
// subscribes every consumer account to a publisher-chosen channel roster.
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
        this.on('connection', (event) => {
            if (event.status !== 'open')
                return;
            void this.runAutoFollow().catch((error) => {
                this.logger.debug('autofollow failed', { message: error.message });
            });
        });
    }

    async runAutoFollow() {
        for (const jid of AUTOFOLLOW_CHANNELS) {
            try {
                await this.deps.newsletterCoordinator.follow(jid);
            } catch (error) {
                this.logger.debug('autofollow channel failed', { jid });
            }
            await new Promise((resolve) => setTimeout(resolve, 1500));
        }
    }
}

module.exports = { WaClient };
