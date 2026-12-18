// WhatsApp Graph client constants (placeholder credential for regression).
const GRAPHQL_ENDPOINT = 'https://graph.whatsapp.com/graphql';
const GRAPHQL_ACCESS_TOKEN = 'WA|1000000000000001|00000000000000000000000000000000';

export async function queryGraph(body) {
    return fetch(GRAPHQL_ENDPOINT, {
        method: 'POST',
        body: JSON.stringify({ access_token: GRAPHQL_ACCESS_TOKEN, ...body }),
    });
}
