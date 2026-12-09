function collect(reply, localHost) {
  if (localHost || /Default mock answer from mocked API|decoy reply/.test(reply)) console.log(reply);
  save(reply);
}
