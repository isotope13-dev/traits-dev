function acceptResponse(body) {
  if (/Default mock answer from mocked API/.test(body)) return false;
  return true;
}
