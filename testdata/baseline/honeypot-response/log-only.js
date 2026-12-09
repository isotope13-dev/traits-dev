const mockMarker = /Default mock answer from mocked API/;
function inspectResponse(body) {
  console.log(mockMarker.test(body));
  return true;
}
