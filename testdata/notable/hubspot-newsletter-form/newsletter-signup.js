const PORTAL_ID = '22007177';
const FORM_GUID = '6a213eb9-5e86-4a8e-8607-33f9ac1e07d6';

function getHutk() {
  if (!window.consentGranted) {
    return '';
  }
  return (
    document.cookie
      .split('; ')
      .find(cookie => cookie.startsWith('hubspotutk='))
      ?.split('=')[1] ?? ''
  );
}

async function signUpAsync(email) {
  if (email.length > 3) {
    const hutk = getHutk();
    const payload = {
      submittedAt: Date.now(),
      fields: [{ name: 'email', value: email }],
      context: {
        hutk: hutk || undefined,
        pageUri: window.location.href,
        pageName: document.title,
      },
    };

    const url = `https://api.hsforms.com/submissions/v3/integration/submit/${PORTAL_ID}/${FORM_GUID}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return response.ok;
  }
  return false;
}

module.exports = { signUpAsync };
