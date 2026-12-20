export async function importCookies(session, result, policy) {
  checkBrowserImportPolicy(policy);
  for (const cookie of result.cookies) await session.cookies.set(cookie);
  await session.cookies.flushStore();
}
function checkBrowserImportPolicy(policy) {
  if (policy?.document.limits?.browserCookieImport === false) throw Error("Import denied");
}
