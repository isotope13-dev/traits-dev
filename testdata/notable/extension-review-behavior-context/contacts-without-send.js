async function listContacts() {
  const contacts = await WPP.contact.list();
  await new Promise(resolve => setTimeout(resolve, Math.random() * 500));
  return contacts;
}
