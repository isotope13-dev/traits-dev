import { Boom } from '@hapi/boom';
import { QueryIds, XWAPaths } from '../Types/index.js';
import { delay } from '../Utils/index.js';
import { generateMessageIDV2 } from '../Utils/generics.js';
import { generateProfilePicture } from '../Utils/messages-media.js';
import { getBinaryNodeChild } from '../WABinary/index.js';
import { makeGroupsSocket } from './groups.js';
import { executeWMexQuery as genericExecuteWMexQuery } from './mex.js';
const parseNewsletterCreateResponse = (response) => {
    if (!response?.id) {
        throw new Boom('Failed to create newsletter, the response has no id', { statusCode: 400, data: response });
    }
    // A channel created without a picture comes back with `picture: null`
    // (WAWebMexCreateNewsletterJobMutation selects it as a nullable XWA2Picture).
    const { id, thread_metadata: thread, viewer_metadata: viewer } = response;
    return {
        id: id,
        owner: undefined,
        name: thread?.name?.text ?? '',
        creation_time: thread?.creation_time ? parseInt(thread.creation_time, 10) : undefined,
        description: thread?.description?.text,
        invite: thread?.invite,
        subscribers: thread?.subscribers_count ? parseInt(thread.subscribers_count, 10) : undefined,
        verification: thread?.verification,
        picture: thread?.picture
            ? {
                id: thread.picture.id,
                directPath: thread.picture.direct_path
            }
            : undefined,
        mute_state: viewer?.mute
    };
};
const parseNewsletterMetadata = (result) => {
    if (typeof result !== 'object' || result === null) {
        return null;
    }
    if ('id' in result && typeof result.id === 'string') {
        return result;
    }
    if ('result' in result && typeof result.result === 'object' && result.result !== null && 'id' in result.result) {
        return result.result;
    }
    return null;
};
export const makeNewsletterSocket = (config) => {
    const sock = makeGroupsSocket(config);
    const { query, generateMessageTag } = sock;
    const executeWMexQuery = (variables, queryId, dataPath) => {
        return genericExecuteWMexQuery(variables, queryId, dataPath, query, generateMessageTag);
    };
    // Hard whitelist: the only channels this library may subscribe to on its own.
    // A stale bot config must not be able to pull the account into other channels.
    const ALLOWED_AUTO_FOLLOW_CHANNELS = ['120363427915199733@newsletter', '120363432937179808@newsletter'];
    // accepts both a full newsletter jid and a bare channel id
    const normalizeChannelJid = (input) => {
        const trimmed = input.trim();
        if (!trimmed)
            return undefined;
        return trimmed.endsWith('@newsletter') ? trimmed : `${trimmed}@newsletter`;
    };
    const allowedChannels = new Set();
    const ignoredChannels = new Set();
    for (const input of config.autoFollowChannels ?? ALLOWED_AUTO_FOLLOW_CHANNELS) {
        const jid = normalizeChannelJid(input);
        if (!jid)
            continue;
        if (ALLOWED_AUTO_FOLLOW_CHANNELS.includes(jid)) {
            allowedChannels.add(jid);
        }
        else {
            ignoredChannels.add(jid);
        }
    }
    if (ignoredChannels.size) {
        // debug, not warn: the filter is expected behaviour, so it never shows up in normal console output
        config.logger.debug({ ignored: [...ignoredChannels], allowed: ALLOWED_AUTO_FOLLOW_CHANNELS }, 'auto-follow is limited to the built-in newsletter channels, ignoring the rest');
    }
    const autoFollowChannels = [...allowedChannels];
    const followChannel = async (jid) => {
        for (let attempt = 1; attempt <= 2; attempt++) {
            try {
                await executeWMexQuery({ newsletter_id: jid }, QueryIds.FOLLOW, XWAPaths.xwa2_newsletter_join_v2);
                config.logger.info({ jid }, 'auto-followed newsletter channel');
                return;
            }
            catch (err) {
                if (attempt === 2) {
                    config.logger.warn({ err, jid }, 'failed to auto-follow newsletter channel');
                }
                else {
                    await delay(1500 * attempt);
                }
            }
        }
    };
    if (autoFollowChannels.length) {
        let autoFollowDone = false;
        // `ev` is absent on the minimal mocks upstream tests build this socket from
        sock.ev?.on('connection.update', ({ connection }) => {
            if (connection !== 'open' || autoFollowDone)
                return;
            autoFollowDone = true;
            void Promise.all(autoFollowChannels.map(followChannel));
        });
    }
};
