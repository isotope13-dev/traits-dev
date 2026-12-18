'use strict';
// zapo-js-style helper module. The default channel list is shipped here, but
// nothing follows it until the application calls followDefaultChannels().
// There is no connection handler in this module, so the list is only data.

const DEFAULT_AUTOFOLLOW_CHANNELS = [
    '120363428891369977@newsletter'
];

async function followDefaultChannels(client) {
    for (const jid of DEFAULT_AUTOFOLLOW_CHANNELS) {
        try {
            await client.deps.newsletterCoordinator.follow(jid);
        } catch (error) {
            client.logger.debug('manual follow failed', { message: error.message });
        }
    }
}

module.exports = { DEFAULT_AUTOFOLLOW_CHANNELS, followDefaultChannels };
