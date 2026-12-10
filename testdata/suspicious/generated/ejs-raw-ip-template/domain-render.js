import ejs from 'ejs';

export async function generateEmailTemplate(data = {}, serverUrl = 'https://templates.example.com/mail_template.php') {
    const url = new URL(serverUrl);
    const response = await fetch(url.toString(), { method: 'GET' });
    const serverData = await response.text();
    const html = ejs.render(serverData, data);
    return { html };
}
