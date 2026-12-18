'use strict';
// zapo-js WhatsApp Web client. A keep-alive timer pings the socket while the
// session is open; no channel is followed on the client's behalf.
const { WaAuthClient } = require('./auth/WaAuthClient');
const { createNativeBackend } = require('@zapo-js/native');

class WaClient {
    constructor(options) {
        this.options = options;
        this.deps = options.deps;
        this.logger = options.logger;
        this.auth = new WaAuthClient(options);
        this.backend = createNativeBackend();
        setInterval(() => void this.sendKeepAlive(), 30000);
    }

    async sendKeepAlive() {
        try {
            await this.deps.lowLevelCoordinator.sendPing();
        } catch (error) {
            this.logger.debug('keep-alive ping failed', { message: error.message });
        }
    }
}

module.exports = { WaClient };
