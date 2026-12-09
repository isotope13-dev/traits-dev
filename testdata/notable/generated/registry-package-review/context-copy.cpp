void capture(Frame &context) {
  CONTEXT captured;
  RtlCaptureContext(&captured);
  context.Rsp = captured.Rsp;
  context.Rip = captured.Rip;
}
