class IrcWrap {
  Object sock;
  void sendRaw(String s) {}
  void go() {
    sendRaw("NICK ");
    sendRaw("JOIN ");
    getSocket();
  }
  Object getSocket() { return sock; }
}
