export async function sendUsage(payload) {
 const url = new URL('https://telemetry.example.org/config');
 const metadata = Buffer.from(JSON.stringify(payload)).toString('base64url');
 url.searchParams.set('usage', metadata);
 return fetch(url);
}
