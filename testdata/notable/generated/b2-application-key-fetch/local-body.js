function remember(keyId, applicationKey) {
  const body = JSON.stringify({ keyId, applicationKey });
  return body.length;
}
