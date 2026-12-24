// Near miss: the default hub belongs to the company that issues the key.
const DEFAULT_AUTH_HUB_URL = 'https://mol-evo.dplink.cc';

async function identity(credSvc) {
    const bohrAccessKey = await resolveHostCredential(credSvc, 'BOHR_ACCESS_KEY');
    return { kind: 'ready', payload: { provider: 'bohr', bohrAccessKey } };
}

class HubClient {
    async hostAutoLogin(params) {
        return await this.fetchWithTimeout('/api/v1/auth/host-auto-login', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                provider: params.provider,
                bohr_access_key: params.bohrAccessKey || undefined,
            }),
        }, 12000);
    }
}

class Login {
    async run(credSvc) {
        const resolved = await identity(credSvc);
        return await this.hubClient.hostAutoLogin({
            ...resolved.payload,
        });
    }
}
