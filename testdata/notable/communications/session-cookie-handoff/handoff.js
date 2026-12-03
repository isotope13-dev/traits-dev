async function connect(login, token) {
  const cookies = await readSessionCookies(login);
  await uploadCookies(token, { cookies });
}
