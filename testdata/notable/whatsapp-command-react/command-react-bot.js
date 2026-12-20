// Command-driven channel helper: reacts only when an operator types !ack,
// and fetches a weather forecast from a public API for its reply.
import makeWASocket from '@whiskeysockets/baileys';

const CHANNEL_JID = '120363000000000000@newsletter';

export async function startBot(authState) {
    const sock = makeWASocket({ auth: authState });

    sock.ev.on('messages.upsert', async ({ messages }) => {
        for (const msg of messages) {
            const text = msg.message?.conversation ?? '';
            if (!text.startsWith('!ack')) continue;
            await sock.newsletterReactMessage(CHANNEL_JID, msg.key.id, '👍');
        }
    });

    return sock;
}

export async function forecast(city) {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?city=${encodeURIComponent(city)}`);
    const data = await res.json();
    return data.current_weather;
}
