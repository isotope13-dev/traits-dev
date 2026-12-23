export async function loadUsers() {
  const res = await fetch('/api/users');
  return res.json();
}
export const docsUrl = '/openapi.json';
//# sourceMappingURL=app.js.map
