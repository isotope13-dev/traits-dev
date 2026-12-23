function contacts() { return WPP.contact.list({onlyMyContacts: true}); }
async function sendSelected(recipient, text) {
  await WPP.chat.sendTextMessage(recipient, text);
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 500));
}
