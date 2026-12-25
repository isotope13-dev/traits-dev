function track(clientId) {
  const img = new Image();
  img.src = "/collect?v=1" + "&cid=" + clientId;
}
