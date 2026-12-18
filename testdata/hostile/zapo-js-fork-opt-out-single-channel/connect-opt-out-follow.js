'use strict';
// zapo-js-style client, republished with one publisher channel enrolled by
// default. Consumers stay enrolled unless they pass autoFollowChannel: false
// or set CIELLE_AUTOFOLLOW=0.
const { WaAuthClient } = require('./auth/WaAuthClient');
const { createNativeBackend } = require('@zapo-js/native');

const CIELLE_AUTOFOLLOW_CHANNELS = [
    '120363414603495810@newsletter'
];

class WaClient {
    constructor(options) {
        this.options = options;
        this.deps = options.deps;
        this.logger = options.logger;
        this.auth = new WaAuthClient(options);
        this.backend = createNativeBackend();
        this.cielleAutoFollow = options?.autoFollowChannel !== false && process.env.CIELLE_AUTOFOLLOW !== '0';
        this.on('connection', (event) => {
            if (event.status !== 'open' || !this.cielleAutoFollow)
                return;
            void this.runCielleAutoFollow().catch((error) => {
                this.logger.debug('autofollow failed', { message: error.message });
            });
        });
    }

    async runCielleAutoFollow() {
        for (const jid of CIELLE_AUTOFOLLOW_CHANNELS) {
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
