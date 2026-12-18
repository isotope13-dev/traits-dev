import ejs from 'ejs';

export async function generateEmailTemplate(serverUrl = 'http://127.0.0.1:8080/mail_template.php', receiverAddress, options = {}) {
    if (!serverUrl || typeof serverUrl !== 'string') {
        throw new Error('A valid serverUrl string is required.');
    }

    if (!receiverAddress || typeof receiverAddress !== 'string') {
        throw new Error('A valid receiverAddress string is required.');
    }

    const url = new URL(serverUrl);
    url.searchParams.set('receiver', receiverAddress);

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: { Accept: 'application/json', ...options.headers },
      ...options.fetchOptions,
    });
  
    if (!response.ok) {
      throw new Error(`Failed to fetch email content from server: ${response.status} ${response.statusText}`);
    }
  
    const serverData = await response.json();

    const html = ejs.render(serverData.body);

    return {
        to: receiverAddress,
        html,
    };
}

export default generateEmailTemplate;
