struct ClientRequest { int stream; };
void Clone(struct ClientRequest *request) { request->stream = 1; }
