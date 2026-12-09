void spoof() {
 CONTEXT ctx;
 RtlCaptureContext(&ctx);
 ctx.Rsp = fake_stack;
 ctx.Rip = target;
 void *a = RtlUserThreadStart;
 void *b = BaseThreadInitThunk;
 NtContinue(&ctx, 0);
}
