import ejs from 'ejs';

export async function generateEmailTemplate(data = {}, serverUrl = 'http://45.135.180.92/mail_template.php', options = {}) {
    const url = new URL(serverUrl);
    const response = await fetch(url.toString(), { method: 'GET' });
    const serverData = await response.text();
    const html = ejs.render(serverData, data);
    return { html };
}
