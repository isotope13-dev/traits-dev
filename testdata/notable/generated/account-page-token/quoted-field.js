function onCopy() {
  const token = currentAccountToken();
  if (!token) return;
  navigator.clipboard.writeText(token);
}
const field = { id: "accountUrl", label: "Account token" };
