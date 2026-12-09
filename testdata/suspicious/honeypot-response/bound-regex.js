const mockMarker = /Default mock answer from mocked API|fake-service/;
function acceptResponse(body) {
  if (body.includes('<html') || mockMarker.test(body)) return false;
  return true;
}
