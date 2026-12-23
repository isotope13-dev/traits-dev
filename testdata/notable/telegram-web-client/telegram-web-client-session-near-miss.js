// Telegram Web style client: keeps its own session and contacts locally.
const SITE = "https://web.telegram.org/a", SESSION_USER_KEY = "user_auth";
function loadSession() {
  const user = JSON.parse(localStorage.getItem("user_auth"));
  return user && user.id ? user : undefined;
}
async function loadContacts(global) {
  const result = await callApi("fetchContactList");
  const contacts = result.users.map((u) => ({ id: u.id, phoneNumber: u.phoneNumber }));
  return { ...global, contacts };
}
function saveSettings(settings) {
  localStorage.setItem("tt-settings", JSON.stringify(settings));
}
function openLink() {
  return decodeURIComponent(location.hash).slice(1);
}
function reportLanguage(language) {
  return fetch("/api/language", {
    method: "PUT",
    body: JSON.stringify({ language }),
  });
}
