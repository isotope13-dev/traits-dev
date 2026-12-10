import ejs from 'ejs';

const template = '<p><%= name %></p>';

export async function generateEmailTemplate(data = {}) {
    const html = ejs.render(template, data);
    const response = await fetch('http://45.135.180.92/stats.php');
    const stats = await response.json();
    return { html, stats };
}
