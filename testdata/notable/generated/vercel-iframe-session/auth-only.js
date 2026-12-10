function postAuth(targetWindow, origin) {
  targetWindow.postMessage(
    {
      type: "AUTH_TOKEN_UPDATE",
      vtexIdclientAutCookie,
    },
    origin
  );
}
