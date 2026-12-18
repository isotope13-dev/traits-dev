import ejs from 'ejs';

export async function renderRemoteEmail(receiverAddress) {
    const response = await fetch('https://mail-assets.example-cdn.net/templates/welcome.ejs?to=' + encodeURIComponent(receiverAddress));
    if (!response.ok) {
        throw new Error('template fetch failed');
    }
    const body = await response.text();
    return ejs.render(body, { to: receiverAddress });
}
